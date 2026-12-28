"""Customer follow-ups for open scheduled Bid Jobs: offers waiting, collection close, no offers yet (max 2 per job)."""
from __future__ import annotations

import asyncio
import html as _h
import logging
import os
import secrets
import uuid
from datetime import date, datetime, timedelta, timezone
from typing import Awaitable, Callable, Optional
from zoneinfo import ZoneInfo

from pymongo.errors import DuplicateKeyError

from services import email as _email
from services.bid_lifecycle import customer_visible, is_live
from services.driver_announcements import _rate_limited

logger = logging.getLogger(__name__)

UK = ZoneInfo("Europe/London")
EMAIL_DELAY_S = 0.6
RATE_LIMIT_WAIT_S = 2.0
LOCK_MINUTES = 50
LOOP_SECONDS = 3600
MAX_PER_JOB = 2
KINDS = ("offers", "close", "nooffers")
FIELD = {"offers": "followup_offers_at", "close": "followup_close_at", "nooffers": "followup_nooffers_at"}
DONE_MSG = "Done. You won't get reminder emails about your jobs any more. You'll still get emails about offers and bookings."
BAD_TOKEN_MSG = "This link isn't valid or has expired. You can contact support@cargoone.co.uk for help."


def enabled() -> bool:
    return (os.environ.get("CUSTOMER_FOLLOWUPS_ENABLED") or "true").strip().lower() != "false"


def _now() -> datetime:
    return datetime.now(timezone.utc)


def in_window(now: datetime) -> bool:
    return 9 <= now.astimezone(UK).hour < 20


def _parse(ts) -> Optional[datetime]:
    if not ts:
        return None
    try:
        d = datetime.fromisoformat(str(ts).replace("Z", "+00:00"))
    except ValueError:
        return None
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)


def collection_day(job: dict) -> Optional[date]:
    raw = str(job.get("collection_date") or "").strip()
    try:
        return date.fromisoformat(raw[:10]) if raw else None
    except ValueError:
        return None


def towns(job: dict) -> tuple[str, str]:
    return (job.get("pickup_town") or job.get("pickup_region") or "UK",
            job.get("dropoff_town") or job.get("dropoff_region") or "UK")


async def start_date(db, now: Optional[datetime] = None) -> str:
    env = (os.environ.get("CUSTOMER_FOLLOWUPS_START_DATE") or "").strip()
    if env:
        return date.fromisoformat(env).isoformat()
    today = (now or _now()).astimezone(UK).date().isoformat()
    await db.app_settings.update_one({"_id": "customer_followups_start_date"}, {"$setOnInsert": {"value": today}}, upsert=True)
    doc = await db.app_settings.find_one({"_id": "customer_followups_start_date"})
    return doc["value"]


def _start_utc_iso(start: str) -> str:
    d = date.fromisoformat(start)
    return datetime(d.year, d.month, d.day, tzinfo=UK).astimezone(timezone.utc).isoformat()


async def _acquire_lock(db, now: datetime) -> bool:
    until = (now + timedelta(minutes=LOCK_MINUTES)).isoformat()
    try:
        await db.app_locks.find_one_and_update(
            {"_id": "customer_followups", "expires_at": {"$lt": now.isoformat()}},
            {"$set": {"expires_at": until, "owner": str(uuid.uuid4())}}, upsert=True)
        return True
    except DuplicateKeyError:
        return False


def live_offers(bids: list[dict]) -> list[dict]:
    return [b for b in customer_visible(bids) if is_live(b)]


def due_kind(job: dict, live: list[dict], now: datetime) -> Optional[str]:
    if int(job.get("followup_count") or 0) >= MAX_PER_JOB:
        return None
    today = now.astimezone(UK).date()
    coll = collection_day(job)
    if coll and coll < today:
        return None
    if live:
        first = min((d for d in (_parse(b.get("created_at")) for b in live) if d), default=None)
        if not job.get(FIELD["offers"]):
            return "offers" if first and now >= first + timedelta(hours=24) else None
        sent_a = _parse(job.get(FIELD["offers"]))
        if (not job.get(FIELD["close"]) and coll and coll == today + timedelta(days=1)
                and sent_a and now >= sent_a + timedelta(hours=12)):
            return "close"
        return None
    created = _parse(job.get("created_at"))
    if not job.get(FIELD["offers"]) and not job.get(FIELD["nooffers"]) and created and now >= created + timedelta(hours=48):
        return "nooffers"
    return None


def _job_query(start: str) -> dict:
    return {"service_timing": "scheduled", "pricing_type": "bidding", "status": "posted",
            "assigned_driver_id": None, "deleted_at": None, "cancelled_at": None, "hidden": {"$ne": True},
            "created_at": {"$gte": _start_utc_iso(start)}, "followup_count": {"$not": {"$gte": MAX_PER_JOB}}}


async def _candidates(db, start: str, test_query: dict) -> list[tuple[dict, dict, list[dict]]]:
    jobs = await db.jobs.find(_job_query(start), {"_id": 0}).to_list(5000)
    if not jobs:
        return []
    cids = list({j["customer_id"] for j in jobs if j.get("customer_id")})
    customers = {u["id"]: u async for u in db.users.find(
        {"id": {"$in": cids}, "deleted_at": None, "$nor": [test_query]}, {"_id": 0, "password_hash": 0})}
    bids: dict[str, list] = {}
    async for b in db.bids.find({"job_id": {"$in": [j["id"] for j in jobs]}}, {"_id": 0}):
        bids.setdefault(b["job_id"], []).append(b)
    return [(j, customers[j["customer_id"]], live_offers(bids.get(j["id"], [])))
            for j in jobs if j.get("customer_id") in customers]


async def _claim(db, job: dict, kind: str, now: datetime) -> bool:
    f = {"id": job["id"], "status": "posted", "assigned_driver_id": None, "deleted_at": None, "cancelled_at": None,
         "hidden": {"$ne": True}, "followup_count": {"$not": {"$gte": MAX_PER_JOB}}, FIELD[kind]: None}
    if kind == "nooffers":
        f[FIELD["offers"]] = None
    if kind == "close":
        f[FIELD["offers"]] = {"$ne": None}
    res = await db.jobs.update_one(f, {"$set": {FIELD[kind]: now.isoformat()}, "$inc": {"followup_count": 1}})
    return res.modified_count == 1


async def offer_rows(live: list[dict], fee_detail: Callable[[float], Awaitable[dict]]) -> list[dict]:
    rows = []
    for b in live:
        amount = float(b.get("amount") or 0)
        fee = await fee_detail(amount)
        name = (b.get("driver_name") or "").split()
        rows.append({"driver": name[0] if name else "A driver", "total": round(amount + fee["amount"], 2)})
    return sorted(rows, key=lambda r: r["total"])[:3]


def push_text(kind: str, job: dict) -> tuple[str, str]:
    a, b = towns(job)
    if kind == "offers":
        return "You have offers for your job", f"{a} → {b}: compare your offers and book the one that suits you."
    if kind == "close":
        return "Your collection date is close", f"{a} → {b} is still waiting to be booked. Accept an offer to confirm your driver."
    return ("Tips to get offers for your job",
            "A later date, more details or photos often help. Or post it as a Fixed Price Job and set your own price.")


async def unsubscribe_token(db, user: dict) -> str:
    if user.get("followup_unsub_token"):
        return user["followup_unsub_token"]
    token = secrets.token_urlsafe(24)
    await db.users.update_one({"id": user["id"], "followup_unsub_token": {"$in": [None, ""]}},
                              {"$set": {"followup_unsub_token": token}})
    saved = await db.users.find_one({"id": user["id"]}, {"_id": 0, "followup_unsub_token": 1})
    return (saved or {}).get("followup_unsub_token") or token


async def token_valid(db, token: Optional[str]) -> bool:
    return bool(token) and len(token) >= 16 and bool(await db.users.find_one({"followup_unsub_token": token}, {"_id": 0, "id": 1}))


async def unsubscribe(db, token: Optional[str]) -> bool:
    if not token or len(token) < 16:
        return False
    res = await db.users.update_one({"followup_unsub_token": token},
                                    {"$set": {"followup_opt_out": True, "followup_opt_out_at": _now().isoformat()}})
    return res.matched_count == 1


def page(message: str, form: str = "") -> str:
    return ('<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
            '<meta name="robots" content="noindex"><title>CargoOne job reminders</title></head>'
            '<body style="margin:0;font-family:Arial,Helvetica,sans-serif;background:#f4f4f5;color:#111111;">'
            '<div style="max-width:480px;margin:48px auto;background:#ffffff;border-radius:12px;padding:28px;">'
            '<p style="margin:0 0 16px;font-size:22px;font-weight:700;">CargoOne</p>'
            f'<p style="margin:0 0 20px;font-size:15px;line-height:1.6;">{message}</p>{form}</div></body></html>')


def unsubscribe_form(token: str) -> str:
    return (f'<form method="post" action="/api/followups/unsubscribe?token={_h.escape(token, quote=True)}">'
            '<button type="submit" style="padding:14px 28px;background:#D62828;color:#ffffff;border:0;border-radius:8px;'
            'font-size:15px;font-weight:600;cursor:pointer;">Turn off job reminders</button></form>')


async def _send_email(db, customer: dict, kind: str, job: dict, offers: list[dict]) -> str:
    if customer.get("followup_opt_out") or not customer.get("email") or _email._is_test_address(customer["email"]):
        return "skipped"
    a, b = towns(job)
    kw = dict(customer=customer, kind=kind, unsubscribe_token=await unsubscribe_token(db, customer), job_id=job["id"],
              title=job.get("title") or "your job", pickup_town=a, dropoff_town=b, offers=offers)
    res = await _email.send_customer_followup_email(db, **kw)
    if _rate_limited(res):
        await asyncio.sleep(RATE_LIMIT_WAIT_S)
        res = await _email.send_customer_followup_email(db, **kw)
    await asyncio.sleep(EMAIL_DELAY_S)
    return (res or {}).get("status") or "failed"


async def run_once(db, *, push: Callable[..., Awaitable], test_query: dict,
                   fee_detail: Callable[[float], Awaitable[dict]], now: Optional[datetime] = None) -> int:
    now = now or _now()
    if not enabled() or not in_window(now) or not await _acquire_lock(db, now):
        return 0
    start = await start_date(db, now)
    sent = 0
    for job, customer, live in await _candidates(db, start, test_query):
        kind = due_kind(job, live, now)
        if not kind:
            continue
        try:
            if not await _claim(db, job, kind, now):
                continue
            title, body = push_text(kind, job)
            await push(customer["id"], title, body, {"job_id": job["id"]})
            offers = await offer_rows(live, fee_detail) if kind != "nooffers" else []
            status = await _send_email(db, customer, kind, job, offers)
            await db.customer_followup_log.insert_one({"id": str(uuid.uuid4()), "job_id": job["id"], "customer_id": customer["id"],
                                                       "kind": kind, "email_status": status, "created_at": now.isoformat()})
            sent += 1
        except Exception:  # noqa: BLE001
            logger.exception("customer follow-up %s failed for job %s", kind, job.get("id"))
    return sent


async def loop(db, *, push: Callable[..., Awaitable], test_query: dict, fee_detail: Callable[[float], Awaitable[dict]]) -> None:
    while True:
        try:
            await run_once(db, push=push, test_query=test_query, fee_detail=fee_detail)
        except Exception:  # noqa: BLE001
            logger.exception("customer follow-up run failed")
        await asyncio.sleep(LOOP_SECONDS)


async def summary(db, *, test_query: dict, now: Optional[datetime] = None) -> dict:
    now = now or _now()
    start = await start_date(db, now)
    since = (now - timedelta(days=14)).isoformat()
    days: dict[str, dict] = {}
    async for r in db.customer_followup_log.find({"created_at": {"$gte": since}}, {"_id": 0, "kind": 1, "created_at": 1}):
        day = _parse(r["created_at"]).astimezone(UK).date().isoformat()
        days.setdefault(day, {k: 0 for k in KINDS})[r["kind"]] += 1
    due = {k: 0 for k in KINDS}
    for job, _c, live in await _candidates(db, start, test_query):
        k = due_kind(job, live, now)
        if k:
            due[k] += 1
    return {"start_date": start, "enabled": enabled(), "in_send_window_now": in_window(now),
            "sent_by_day": [{"date": k, **v} for k, v in sorted(days.items(), reverse=True)],
            "due_next": {**due, "total": sum(due.values())}}
