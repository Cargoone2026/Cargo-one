"""Admin → approved drivers announcements (in-app + push, optional email)."""
from __future__ import annotations

import asyncio
import logging
import uuid
from datetime import datetime, timedelta, timezone
from typing import Awaitable, Callable

logger = logging.getLogger("cargoone.announcements")

TITLE_MAX = 60
BODY_MAX = 200
COOLDOWN = timedelta(hours=12)
SEND_DELAY_S = 0.2
TEST_EMAIL_REGEX = r"@(example\.com|example\.org|test\.com)$"
_send_lock = asyncio.Lock()


class AnnouncementBlocked(Exception):
    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status
        self.message = message


# Same "Approved" definition as the admin Drivers page (status == active), minus suspended/deleted/test accounts.
AUDIENCE_QUERY = {
    "role": "driver",
    "status": "active",
    "deleted_at": None,
    "is_test": {"$ne": True},
    "email": {"$not": {"$regex": TEST_EMAIL_REGEX, "$options": "i"}},
}


def _has_push(u: dict) -> bool:
    return any(isinstance(t.get("token"), str) and t["token"].startswith("ExponentPushToken[") for t in (u.get("push_tokens") or []))


async def audience(db) -> list[dict]:
    return await db.users.find(AUDIENCE_QUERY, {"_id": 0, "id": 1, "name": 1, "email": 1, "push_tokens": 1}).to_list(20000)


async def preview(db) -> dict:
    users = await audience(db)
    return {
        "recipients": len(users),
        "with_push_token": sum(1 for u in users if _has_push(u)),
        "with_email": sum(1 for u in users if u.get("email")),
    }


async def _check_can_send(db, title: str, body: str) -> None:
    last = await db.driver_announcements.find_one({}, {"_id": 0}, sort=[("created_at", -1)])
    if not last:
        return
    since = datetime.now(timezone.utc) - COOLDOWN
    if datetime.fromisoformat(last["created_at"]) > since:
        raise AnnouncementBlocked(429, "An announcement was already sent in the last 12 hours. Please try again later.")
    if last.get("title") == title and last.get("body") == body:
        raise AnnouncementBlocked(409, "This is the same title and message as the last announcement.")


async def deliver(db, log_id: str, users: list[dict], *, title: str, body: str, send_push: bool, send_email: bool,
                  push_fn: Callable[..., Awaitable], email_fn: Callable[..., Awaitable], delay: float = SEND_DELAY_S) -> dict:
    notified = pushed = emailed = 0
    for u in users:
        if send_push:
            try:
                await push_fn(u["id"], title, body, {"type": "admin_announcement"})
                notified += 1
                pushed += 1 if _has_push(u) else 0
            except Exception:
                logger.exception("announcement push failed")
        if send_email and u.get("email"):
            try:
                res = await email_fn(db, user=u, title=title, body=body)
                emailed += 1 if (res or {}).get("status") == "sent" else 0
            except Exception:
                logger.exception("announcement email failed")
        if delay:
            await asyncio.sleep(delay)
    counts = {"notified": notified, "pushed": pushed, "emailed": emailed}
    await db.driver_announcements.update_one({"id": log_id}, {"$set": {**counts, "status": "done"}})
    return counts


async def start_send(db, *, title: str, body: str, send_push: bool, send_email: bool, admin_id: str,
                     push_fn, email_fn, spawn: Callable) -> dict:
    if not (send_push or send_email):
        raise AnnouncementBlocked(400, "Choose App notification, Email or both.")
    async with _send_lock:
        await _check_can_send(db, title, body)
        users = await audience(db)
        log = {
            "id": str(uuid.uuid4()), "title": title, "body": body, "send_push": send_push, "send_email": send_email,
            "recipients": len(users), "notified": 0, "pushed": 0, "emailed": 0, "status": "sending",
            "sent_by": admin_id, "created_at": datetime.now(timezone.utc).isoformat(),
        }
        await db.driver_announcements.insert_one(dict(log))
    spawn(deliver(db, log["id"], users, title=title, body=body, send_push=send_push, send_email=send_email,
                  push_fn=push_fn, email_fn=email_fn))
    return {"queued": len(users), "id": log["id"]}


async def recent(db, limit: int = 20) -> list[dict]:
    return await db.driver_announcements.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
