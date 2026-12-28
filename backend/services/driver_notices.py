"""'Your offer is closed' notices for drivers (push + in-app notification only)."""
from __future__ import annotations

import logging
import uuid
from datetime import datetime, timezone
from typing import Awaitable, Callable, Optional

from pymongo.errors import DuplicateKeyError

from services.bid_lifecycle import is_live

logger = logging.getLogger(__name__)
_indexed = False


def _route(job: dict) -> str:
    return f"{job.get('pickup_town') or job.get('pickup_region') or 'UK'} → {job.get('dropoff_town') or job.get('dropoff_region') or 'UK'}"


def text_for(kind: str, job: dict, reason: Optional[str] = None) -> tuple[str, str]:
    r = _route(job)
    if kind == "booked_other":
        return "Job booked with another driver", f"{r}: the customer chose another offer. New jobs are posted every day, keep notifications on."
    if kind == "job_cancelled":
        return "Job cancelled by the customer", f"{r} is no longer needed. Thanks for your offer."
    if kind == "job_removed":
        return "Job no longer available", f"{r} has been removed. Thanks for your offer."
    if kind == "bid_removed":
        return "Your offer was removed", f"Your offer on {r} was removed: {reason}."
    raise ValueError(kind)


async def live_bid_driver_ids(db, job_id: str) -> list[str]:
    bids = await db.bids.find({"job_id": job_id}, {"_id": 0}).to_list(2000)
    return list(dict.fromkeys(b["driver_id"] for b in bids if is_live(b) and b.get("driver_id")))


async def _ensure_index(db) -> None:
    global _indexed
    if not _indexed:
        await db.driver_notice_log.create_index([("driver_id", 1), ("job_id", 1), ("kind", 1)], unique=True)
        _indexed = True


async def send(db, *, job_id: str, kind: str, driver_ids: list[str], push: Callable[..., Awaitable],
               test_query: dict, exclude: Optional[str] = None, reason: Optional[str] = None) -> int:
    ids = [d for d in dict.fromkeys(driver_ids) if d and d != exclude]
    if not ids:
        return 0
    job = await db.jobs.find_one({"id": job_id}, {"_id": 0, "pickup_town": 1, "dropoff_town": 1,
                                                  "pickup_region": 1, "dropoff_region": 1}) or {}
    test_ids = {u["id"] async for u in db.users.find({"id": {"$in": ids}, **test_query}, {"_id": 0, "id": 1})}
    await _ensure_index(db)
    title, body = text_for(kind, job, reason)
    sent = 0
    for did in ids:
        if did in test_ids:
            continue
        try:
            await db.driver_notice_log.insert_one({"id": str(uuid.uuid4()), "driver_id": did, "job_id": job_id,
                                                   "kind": kind, "created_at": datetime.now(timezone.utc).isoformat()})
        except DuplicateKeyError:
            continue
        try:
            await push(did, title, body, {"type": "bid_closed", "job_id": job_id})
            sent += 1
        except Exception:  # noqa: BLE001
            logger.exception("driver notice %s failed for driver %s job %s", kind, did, job_id)
    return sent
