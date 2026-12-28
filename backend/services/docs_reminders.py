"""Automatic missing-documents reminders for new drivers who haven't finished signing up."""
from __future__ import annotations

import asyncio
import logging
import os
import uuid
from datetime import date, datetime, timedelta, timezone
from typing import Awaitable, Callable, Optional
from zoneinfo import ZoneInfo

from pymongo.errors import DuplicateKeyError

from services import driver_announcements as _ann
from services import email as _email

logger = logging.getLogger(__name__)

UK = ZoneInfo("Europe/London")
EMAIL_DELAY_S = 0.6
RATE_LIMIT_WAIT_S = 2.0
LOCK_MINUTES = 50
LOOP_SECONDS = 3600
TITLE_MISSING = "Finish your CargoOne driver sign-up"
TITLE_CHANGES = "Your documents need a quick update"
KINDS = ("r1", "r2", "changes_requested")


def enabled() -> bool:
    return (os.environ.get("DOCS_REMINDERS_ENABLED") or "true").strip().lower() != "false"


def _now() -> datetime:
    return datetime.now(timezone.utc)


def in_window(now: datetime) -> bool:
    return 9 <= now.astimezone(UK).hour < 19


def _parse(ts) -> Optional[datetime]:
    if not ts:
        return None
    try:
        d = datetime.fromisoformat(str(ts).replace("Z", "+00:00"))
    except ValueError:
        return None
    return d if d.tzinfo else d.replace(tzinfo=timezone.utc)


async def start_date(db, now: Optional[datetime] = None) -> str:
    env = (os.environ.get("DOCS_REMINDER_START_DATE") or "").strip()
    if env:
        return date.fromisoformat(env).isoformat()
    today = (now or _now()).astimezone(UK).date().isoformat()
    await db.app_settings.update_one({"_id": "docs_reminder_start_date"}, {"$setOnInsert": {"value": today}}, upsert=True)
    doc = await db.app_settings.find_one({"_id": "docs_reminder_start_date"})
    return doc["value"]


def _start_utc_iso(start: str) -> str:
    d = date.fromisoformat(start)
    return datetime(d.year, d.month, d.day, tzinfo=UK).astimezone(timezone.utc).isoformat()


async def _acquire_lock(db, now: datetime) -> bool:
    until = (now + timedelta(minutes=LOCK_MINUTES)).isoformat()
    try:
        await db.app_locks.find_one_and_update(
            {"_id": "docs_reminders", "expires_at": {"$lt": now.isoformat()}},
            {"$set": {"expires_at": until, "owner": str(uuid.uuid4())}}, upsert=True)
        return True
    except DuplicateKeyError:
        return False


def _last_change_request(u: dict) -> Optional[str]:
    ats = [h.get("at") for h in (u.get("verification_history") or []) if h.get("action") == "request_changes" and h.get("at")]
    return max(ats) if ats else None


def due_kind(u: dict, missing: list[str], now: datetime) -> Optional[tuple[str, Optional[str]]]:
    created = _parse(u.get("created_at"))
    if u.get("status") == "changes_requested":
        at = _last_change_request(u)
        at_d = _parse(at)
        if at and at_d and now >= at_d + timedelta(days=3) and u.get("docs_reminder_cr_for") != at:
            return "changes_requested", at
    if not missing or not created:
        return None
    if not u.get("docs_reminder_1_at") and now >= created + timedelta(days=2):
        return "r1", None
    if u.get("docs_reminder_1_at") and not u.get("docs_reminder_2_at") and now >= created + timedelta(days=7):
        return "r2", None
    return None


def push_text(kind: str, missing: list[str]) -> tuple[str, str]:
    if kind == "changes_requested":
        return TITLE_CHANGES, "Please update the documents we asked about in the Driver app (Profile → Documents)."
    return TITLE_MISSING, f"{len(missing)} of 6 documents left. Upload them in the Driver app (Profile → Documents) so we can check them."


async def _candidates(db, start: str, test_query: dict, required: set):
    q = {"role": "driver", "deleted_at": None, "status": {"$nin": ["active", "suspended"]},
         "created_at": {"$gte": _start_utc_iso(start)}, "$nor": [test_query]}
    users = await db.users.find(q, {"_id": 0, "password_hash": 0}).to_list(20000)
    if not users:
        return []
    have: dict[str, set] = {}
    async for d in db.documents.find({"user_id": {"$in": [u["id"] for u in users]}, "active": True,
                                      "doc_type": {"$in": list(required)}}, {"_id": 0, "user_id": 1, "doc_type": 1}):
        have.setdefault(d["user_id"], set()).add(d["doc_type"])
    order = ["driving_licence", "insurance", "vehicle_registration", "vehicle_photos", "profile_photo", "proof_of_address"]
    ordered = [t for t in order if t in required] + sorted(required - set(order))
    return [(u, [t for t in ordered if t not in have.get(u["id"], set())]) for u in users]


async def _claim(db, u: dict, kind: str, stamp: Optional[str], now: datetime) -> bool:
    if kind == "r1":
        f, s = {"docs_reminder_1_at": {"$in": [None]}}, {"docs_reminder_1_at": now.isoformat()}
    elif kind == "r2":
        f, s = {"docs_reminder_1_at": {"$nin": [None]}, "docs_reminder_2_at": {"$in": [None]}}, {"docs_reminder_2_at": now.isoformat()}
    else:
        f, s = {"docs_reminder_cr_for": {"$ne": stamp}, "status": "changes_requested"}, {"docs_reminder_cr_for": stamp}
    res = await db.users.update_one({"id": u["id"], "deleted_at": None, **f}, {"$set": s})
    return res.modified_count == 1


async def _send_email(db, u: dict, kind: str, doc_types: list[str]) -> str:
    if u.get("announcement_opt_out") or not u.get("email") or _email._is_test_address(u["email"]):
        return "skipped"
    token = await _ann.unsubscribe_token(db, u)
    cr = kind == "changes_requested"
    kw = dict(driver=u, unsubscribe_token=token, subject=TITLE_CHANGES if cr else TITLE_MISSING, doc_types=doc_types,
              changes_requested=cr, reason=u.get("changes_requested_reason") if cr else None)
    res = await _email.send_docs_reminder_email(db, **kw)
    if _ann._rate_limited(res):
        await asyncio.sleep(RATE_LIMIT_WAIT_S)
        res = await _email.send_docs_reminder_email(db, **kw)
    await asyncio.sleep(EMAIL_DELAY_S)
    return (res or {}).get("status") or "failed"


async def run_once(db, *, push: Callable[..., Awaitable], test_query: dict, required: set,
                   now: Optional[datetime] = None) -> int:
    now = now or _now()
    if not enabled() or not in_window(now) or not await _acquire_lock(db, now):
        return 0
    start = await start_date(db, now)
    sent = 0
    for u, missing in await _candidates(db, start, test_query, required):
        due = due_kind(u, missing, now)
        if not due:
            continue
        kind, stamp = due
        try:
            if not await _claim(db, u, kind, stamp, now):
                continue
            doc_types = (u.get("changes_requested_doc_types") or []) if kind == "changes_requested" else missing
            title, body = push_text(kind, missing)
            await push(u["id"], title, body, {"type": "docs_reminder", "doc_types": doc_types})
            status = await _send_email(db, u, kind, doc_types)
            await db.docs_reminder_log.insert_one({"id": str(uuid.uuid4()), "driver_id": u["id"], "kind": kind,
                                                   "email_status": status, "created_at": now.isoformat()})
            sent += 1
        except Exception:  # noqa: BLE001
            logger.exception("docs reminder %s failed for driver %s", kind, u.get("id"))
    return sent


async def loop(db, *, push: Callable[..., Awaitable], test_query: dict, required: set) -> None:
    while True:
        try:
            await run_once(db, push=push, test_query=test_query, required=required)
        except Exception:  # noqa: BLE001
            logger.exception("docs reminder run failed")
        await asyncio.sleep(LOOP_SECONDS)


async def summary(db, *, test_query: dict, required: set, now: Optional[datetime] = None) -> dict:
    now = now or _now()
    start = await start_date(db, now)
    since = (now - timedelta(days=14)).isoformat()
    days: dict[str, dict] = {}
    async for r in db.docs_reminder_log.find({"created_at": {"$gte": since}}, {"_id": 0, "kind": 1, "created_at": 1}):
        day = _parse(r["created_at"]).astimezone(UK).date().isoformat()
        days.setdefault(day, {k: 0 for k in KINDS})[r["kind"]] += 1
    due = {k: 0 for k in KINDS}
    for u, missing in await _candidates(db, start, test_query, required):
        d = due_kind(u, missing, now)
        if d:
            due[d[0]] += 1
    return {"start_date": start, "enabled": enabled(), "in_send_window_now": in_window(now),
            "sent_by_day": [{"date": k, **v} for k, v in sorted(days.items(), reverse=True)],
            "due_next": {**due, "total": sum(due.values())}}
