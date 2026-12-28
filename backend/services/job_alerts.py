"""New job alerts for approved drivers (scheduled Bid Jobs and Fixed Price Jobs only)."""
from __future__ import annotations

import asyncio
import logging
import os
import secrets
import uuid
from datetime import datetime, timezone
from typing import Awaitable, Callable, Optional
from zoneinfo import ZoneInfo

from pymongo.errors import DuplicateKeyError

from services import email as _email
from services.driver_announcements import _rate_limited
from services.job_rules import vehicle_match

logger = logging.getLogger(__name__)

EMAIL_DAILY_CAP = 3
EMAIL_DELAY_S = 0.6
RATE_LIMIT_WAIT_S = 2.0
_UK = ZoneInfo("Europe/London")
_indexed = False


def enabled() -> bool:
    return (os.environ.get("JOB_ALERTS_ENABLED") or "true").strip().lower() != "false"


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _uk_day_start_iso() -> str:
    uk = _now().astimezone(_UK)
    return uk.replace(hour=0, minute=0, second=0, microsecond=0).astimezone(timezone.utc).isoformat()


def job_type_label(job: dict) -> str:
    return "Bid Job" if job.get("pricing_type") == "bidding" else "Fixed Price Job"


def _short_date(value) -> str:
    if not value:
        return ""
    try:
        d = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
        return f"{d.day} {d.strftime('%b')}"
    except ValueError:
        return str(value)


def _towns(job: dict) -> tuple[str, str]:
    return (job.get("pickup_town") or job.get("pickup_region") or "UK",
            job.get("dropoff_town") or job.get("dropoff_region") or "UK")


def _driver_point(d: dict) -> Optional[tuple[float, float]]:
    loc = d.get("last_location") or {}
    for lat, lng in ((loc.get("lat"), loc.get("lng")), (d.get("live_lat"), d.get("live_lng"))):
        if lat is not None and lng is not None:
            try:
                return float(lat), float(lng)
            except (TypeError, ValueError):
                continue
    return None


def suits(job: dict, driver: dict) -> bool:
    res = vehicle_match(job, driver.get("admin_vehicle_tags") or [])
    if job.get("specialist"):
        return res["allowed"] is True
    return res["warning"] is None


def job_qualifies(job: dict) -> bool:
    return (job.get("service_timing") == "scheduled" and job.get("pricing_type") in ("bidding", "fixed")
            and job.get("status") == "posted" and not job.get("deleted_at") and not job.get("hidden"))


def push_text(job: dict, distance: Optional[int]) -> tuple[str, str]:
    p, d = _towns(job)
    title = f"New {job_type_label(job)}: {p} → {d}"
    parts = [(job.get("title") or "New job")[:40]]
    if job.get("collection_date"):
        parts.append(f"Collect {_short_date(job.get('collection_date'))}")
    if distance is not None:
        parts.append(f"{distance} mi from you")
    return title, " · ".join(parts)


async def _ensure_index(db) -> None:
    global _indexed
    if not _indexed:
        await db.job_alert_log.create_index([("job_id", 1), ("driver_id", 1)], unique=True)
        _indexed = True


async def _unsub_token(db, driver: dict) -> str:
    if driver.get("job_alert_unsub_token"):
        return driver["job_alert_unsub_token"]
    token = secrets.token_urlsafe(24)
    await db.users.update_one({"id": driver["id"], "job_alert_unsub_token": {"$in": [None, ""]}},
                              {"$set": {"job_alert_unsub_token": token}})
    saved = await db.users.find_one({"id": driver["id"]}, {"_id": 0, "job_alert_unsub_token": 1})
    return (saved or {}).get("job_alert_unsub_token") or token


async def unsubscribe(db, token: Optional[str]) -> bool:
    if not token or len(token) < 16:
        return False
    res = await db.users.update_one({"job_alert_unsub_token": token},
                                    {"$set": {"job_alert_email_opt_out": True, "job_alert_email_opt_out_at": _now().isoformat()}})
    return res.matched_count == 1


async def _alert_driver(db, job: dict, d: dict, push: Callable[..., Awaitable], haversine: Callable[..., float]) -> bool:
    pt = _driver_point(d)
    distance = None
    if pt and job.get("pickup_lat") is not None and job.get("pickup_lng") is not None:
        distance = int(round(haversine(pt[0], pt[1], float(job["pickup_lat"]), float(job["pickup_lng"]))))
    row = {"id": str(uuid.uuid4()), "job_id": job["id"], "driver_id": d["id"], "channels": ["push"],
           "distance_miles": distance, "created_at": _now().isoformat()}
    try:
        await db.job_alert_log.insert_one(row)
    except DuplicateKeyError:
        return False
    title, body = push_text(job, distance)
    await push(d["id"], title, body, {"type": "new_job", "job_id": job["id"]})
    if d.get("job_alert_email_opt_out") or not d.get("email") or _email._is_test_address(d["email"]):
        return True
    sent_today = await db.job_alert_log.count_documents(
        {"driver_id": d["id"], "channels": "email", "created_at": {"$gte": _uk_day_start_iso()}})
    if sent_today >= EMAIL_DAILY_CAP:
        return True
    p, dt = _towns(job)
    kw = dict(driver=d, unsubscribe_token=await _unsub_token(db, d), job_type=job_type_label(job), job_id=job["id"],
              title=job.get("title") or "", pickup_town=p, dropoff_town=dt,
              collection_date=_short_date(job.get("collection_date")), distance_miles=distance,
              vehicle=job.get("recommended_vehicle") or "")
    res = await _email.send_job_alert_email(db, **kw)
    if _rate_limited(res):
        await asyncio.sleep(RATE_LIMIT_WAIT_S)
        res = await _email.send_job_alert_email(db, **kw)
    if (res or {}).get("status") == "sent":
        await db.job_alert_log.update_one({"id": row["id"]}, {"$set": {"channels": ["push", "email"]}})
    await asyncio.sleep(EMAIL_DELAY_S)
    return True


async def send_for_job(db, job_id: str, *, push: Callable[..., Awaitable], haversine: Callable[..., float],
                       test_query: dict) -> int:
    if not enabled():
        return 0
    job = await db.jobs.find_one({"id": job_id}, {"_id": 0})
    if not job or not job_qualifies(job):
        return 0
    if await db.users.find_one({"id": job.get("customer_id"), **test_query}, {"_id": 0, "id": 1}):
        return 0
    await _ensure_index(db)
    blocked = set(job.get("blocked_driver_ids") or [])
    query = {"role": "driver", "status": "active", "documents_verified": True, "deleted_at": None, "$nor": [test_query]}
    proj = {"_id": 0, "id": 1, "name": 1, "email": 1, "admin_vehicle_tags": 1, "last_location": 1, "live_lat": 1,
            "live_lng": 1, "job_alert_email_opt_out": 1, "job_alert_unsub_token": 1}
    sent = 0
    async for d in db.users.find(query, proj):
        if d["id"] in blocked or not suits(job, d):
            continue
        try:
            if await _alert_driver(db, job, d, push, haversine):
                sent += 1
        except Exception:  # noqa: BLE001
            logger.exception("job alert failed for driver %s job %s", d.get("id"), job_id)
    return sent


async def admin_summary(db, job_id: str) -> dict:
    rows = await db.job_alert_log.find({"job_id": job_id}, {"_id": 0}).sort("created_at", 1).to_list(5000)
    ids = [r["driver_id"] for r in rows]
    users = {u["id"]: u async for u in db.users.find({"id": {"$in": ids}}, {"_id": 0, "id": 1, "name": 1, "town": 1})}
    return {
        "job_id": job_id,
        "drivers_alerted": len(rows),
        "emails_sent": sum(1 for r in rows if "email" in (r.get("channels") or [])),
        "drivers": [{"driver_id": r["driver_id"], "name": users.get(r["driver_id"], {}).get("name"),
                     "town": users.get(r["driver_id"], {}).get("town"), "distance_miles": r.get("distance_miles"),
                     "channels": r.get("channels"), "created_at": r.get("created_at")} for r in rows],
    }
