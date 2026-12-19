"""Admin → users announcements by group (in-app + push, optional email)."""
from __future__ import annotations

import asyncio
import logging
import secrets
import uuid
from datetime import datetime, timedelta, timezone
from typing import Awaitable, Callable

logger = logging.getLogger("cargoone.announcements")

TITLE_MAX = 60
BODY_MAX = 200
EMAIL_BODY_MAX = 1500
COOLDOWN = timedelta(hours=12)
SEND_DELAY_S = 0.6
RATE_LIMIT_WAIT_S = 2.0
TEST_EMAIL_REGEX = r"@(example\.com|example\.org|test\.com)$"
_send_lock = asyncio.Lock()

DEFAULT_AUDIENCE = "approved_drivers"
AUDIENCE_NAMES = {
    "approved_drivers": "approved drivers",
    "drivers_in_review": "drivers in review",
    "drivers_no_documents": "drivers with no documents",
    "customers": "customers",
}


class AnnouncementBlocked(Exception):
    def __init__(self, status: int, message: str):
        super().__init__(message)
        self.status = status
        self.message = message


_EXCLUDE = {
    "deleted_at": None,
    "is_test": {"$ne": True},
    "email": {"$not": {"$regex": TEST_EMAIL_REGEX, "$options": "i"}},
}
# Same "Approved" definition as the admin Drivers page (status == active), minus suspended/deleted/test accounts.
AUDIENCE_QUERY = {"role": "driver", "status": "active", **_EXCLUDE}
_QUERIES = {
    "approved_drivers": AUDIENCE_QUERY,
    "drivers_in_review": {"role": "driver", "status": {"$in": ["pending", "changes_requested"]}, **_EXCLUDE},
    "drivers_no_documents": {"role": "driver", "status": "pending", **_EXCLUDE},
    "customers": {"role": "customer", "status": {"$ne": "suspended"}, **_EXCLUDE},
}
_FIELDS = {"_id": 0, "id": 1, "name": 1, "email": 1, "push_tokens": 1, "announcement_opt_out": 1, "announcement_unsub_token": 1}


def has_unsubscribe(aud: str) -> bool:
    return aud != "approved_drivers"


def _has_push(u: dict) -> bool:
    return any(isinstance(t.get("token"), str) and t["token"].startswith("ExponentPushToken[") for t in (u.get("push_tokens") or []))


async def _with_docs(db, ids: list[str]) -> set[str]:
    if not ids:
        return set()
    return set(await db.documents.distinct("user_id", {"user_id": {"$in": ids}, "active": {"$ne": False}}))


async def _members(db, aud: str) -> list[dict]:
    """Everyone in the group, including opted-out users, deduped by id and lower-case email."""
    users = await db.users.find(_QUERIES[aud], _FIELDS).to_list(50000)
    if aud in ("drivers_in_review", "drivers_no_documents"):
        docs = await _with_docs(db, [u["id"] for u in users])
        want = aud == "drivers_in_review"
        users = [u for u in users if (u["id"] in docs) == want]
    seen_ids, seen_emails, out = set(), set(), []
    for u in users:
        email = (u.get("email") or "").strip().lower()
        if u["id"] in seen_ids or (email and email in seen_emails):
            continue
        seen_ids.add(u["id"])
        if email:
            seen_emails.add(email)
        out.append(u)
    return out


def _split(aud: str, members: list[dict]) -> tuple[list[dict], int]:
    """(recipients, opted out). Approved drivers keep push when opted out, so they stay recipients."""
    opted = [u for u in members if u.get("announcement_opt_out")]
    if aud == "approved_drivers":
        return members, len(opted)
    return [u for u in members if not u.get("announcement_opt_out")], len(opted)


async def audience(db, aud: str = DEFAULT_AUDIENCE) -> list[dict]:
    return _split(aud, await _members(db, aud))[0]


def _counts(users: list[dict]) -> dict:
    return {
        "recipients": len(users),
        "with_push_token": sum(1 for u in users if _has_push(u)),
        "with_email": sum(1 for u in users if u.get("email") and not u.get("announcement_opt_out")),
    }


async def preview(db, aud: str = DEFAULT_AUDIENCE) -> dict:
    return _counts(await audience(db, aud))


async def all_counts(db) -> dict:
    out = {}
    for aud in AUDIENCE_NAMES:
        users, opted = _split(aud, await _members(db, aud))
        out[aud] = {**_counts(users), "opted_out": opted}
    return out


async def unsubscribe_token(db, user: dict) -> str:
    if user.get("announcement_unsub_token"):
        return user["announcement_unsub_token"]
    token = secrets.token_urlsafe(24)
    await db.users.update_one({"id": user["id"], "announcement_unsub_token": {"$in": [None, ""]}},
                              {"$set": {"announcement_unsub_token": token}})
    saved = await db.users.find_one({"id": user["id"]}, {"_id": 0, "announcement_unsub_token": 1})
    user["announcement_unsub_token"] = (saved or {}).get("announcement_unsub_token") or token
    return user["announcement_unsub_token"]


async def unsubscribe(db, token: str | None) -> bool:
    if not token or len(token) < 16:
        return False
    res = await db.users.update_one(
        {"announcement_unsub_token": token},
        {"$set": {"announcement_opt_out": True, "announcement_opt_out_at": datetime.now(timezone.utc).isoformat()}})
    return res.matched_count == 1


def _audience_filter(aud: str) -> dict:
    if aud == DEFAULT_AUDIENCE:
        return {"$or": [{"audience": aud}, {"audience": {"$exists": False}}]}
    return {"audience": aud}


async def _check_can_send(db, aud: str, title: str, body: str) -> None:
    last = await db.driver_announcements.find_one({**_audience_filter(aud), "test": {"$ne": True}}, {"_id": 0},
                                                  sort=[("created_at", -1)])
    if not last:
        return
    since = datetime.now(timezone.utc) - COOLDOWN
    if datetime.fromisoformat(last["created_at"]) > since:
        raise AnnouncementBlocked(429, f"A message was already sent to {AUDIENCE_NAMES[aud]} in the last 12 hours. Please try again later.")
    if last.get("title") == title and last.get("body") == body:
        raise AnnouncementBlocked(409, "This is the same title and message as the last announcement.")


def _rate_limited(res: dict) -> bool:
    err = str((res or {}).get("error") or "").lower()
    return (res or {}).get("status") == "failed" and ("429" in err or "rate" in err or "too many" in err)


async def deliver(db, log_id: str, users: list[dict], *, title: str, body: str, send_push: bool, send_email: bool,
                  push_fn: Callable[..., Awaitable], email_fn: Callable[..., Awaitable], delay: float | None = None,
                  aud: str = DEFAULT_AUDIENCE, email_body: str | None = None) -> dict:
    delay = SEND_DELAY_S if delay is None else delay
    notified = pushed = emailed = failed = skipped = 0
    for u in users:
        if send_push:
            try:
                res = await push_fn(u["id"], title, body, {"type": "admin_announcement"})
                notified += 1
                if isinstance(res, dict) and "sent" in res:
                    pushed += int(res.get("sent") or 0)
                    failed += int(res.get("failed") or 0)
                else:
                    pushed += 1 if _has_push(u) else 0
            except Exception:
                failed += 1
                logger.exception("announcement push failed")
        if send_email and u.get("email"):
            if u.get("announcement_opt_out"):
                skipped += 1
            else:
                try:
                    kw = {}
                    if has_unsubscribe(aud):
                        kw["unsubscribe_token"] = await unsubscribe_token(db, u)
                    res = await email_fn(db, user=u, title=title, body=email_body or body, **kw)
                    if _rate_limited(res):
                        await asyncio.sleep(RATE_LIMIT_WAIT_S)
                        res = await email_fn(db, user=u, title=title, body=email_body or body, **kw)
                    status = (res or {}).get("status")
                    emailed += 1 if status == "sent" else 0
                    failed += 1 if status == "failed" else 0
                except Exception:
                    failed += 1
                    logger.exception("announcement email failed")
                if delay:
                    await asyncio.sleep(delay)
    counts = {"notified": notified, "pushed": pushed, "emailed": emailed, "failed": failed, "skipped_opt_out": skipped}
    await db.driver_announcements.update_one({"id": log_id}, {"$set": {**counts, "status": "done"}})
    return counts


def _check_channels(send_push: bool, send_email: bool, aud: str) -> None:
    if not (send_push or send_email):
        raise AnnouncementBlocked(400, "Choose App notification, Email or both.")
    if aud not in AUDIENCE_NAMES:
        raise AnnouncementBlocked(400, "Unknown audience.")


def _log(*, aud, title, body, email_body, send_push, send_email, recipients, admin_id, test=False) -> dict:
    return {
        "id": str(uuid.uuid4()), "audience": aud, "title": title, "body": body, "email_body": email_body or None,
        "send_push": send_push, "send_email": send_email, "recipients": recipients,
        "notified": 0, "pushed": 0, "emailed": 0, "failed": 0, "skipped_opt_out": 0, "status": "sending",
        "test": test, "sent_by": admin_id, "created_at": datetime.now(timezone.utc).isoformat(),
    }


async def start_send(db, *, title: str, body: str, send_push: bool, send_email: bool, admin_id: str,
                     push_fn, email_fn, spawn: Callable, audience_key: str = DEFAULT_AUDIENCE,
                     email_body: str | None = None) -> dict:
    _check_channels(send_push, send_email, audience_key)
    async with _send_lock:
        await _check_can_send(db, audience_key, title, body)
        users = await audience(db, audience_key)
        log = _log(aud=audience_key, title=title, body=body, email_body=email_body, send_push=send_push,
                   send_email=send_email, recipients=len(users), admin_id=admin_id)
        await db.driver_announcements.insert_one(dict(log))
    spawn(deliver(db, log["id"], users, title=title, body=body, send_push=send_push, send_email=send_email,
                  push_fn=push_fn, email_fn=email_fn, aud=audience_key, email_body=email_body))
    return {"queued": len(users), "id": log["id"]}


async def send_test(db, *, admin: dict, title: str, body: str, send_push: bool, send_email: bool,
                    push_fn, email_fn, audience_key: str = DEFAULT_AUDIENCE, email_body: str | None = None) -> dict:
    """Send only to the logged-in admin, in the chosen group's format. No cooldown; logged as a test."""
    _check_channels(send_push, send_email, audience_key)
    me = await db.users.find_one({"id": admin["id"]}, _FIELDS) or {"id": admin["id"], "email": admin.get("email"), "name": admin.get("name")}
    me = {**me, "announcement_opt_out": False}
    log = _log(aud=audience_key, title=title, body=body, email_body=email_body, send_push=send_push,
               send_email=send_email, recipients=1, admin_id=admin["id"], test=True)
    await db.driver_announcements.insert_one(dict(log))
    counts = await deliver(db, log["id"], [me], title=title, body=body, send_push=send_push, send_email=send_email,
                           push_fn=push_fn, email_fn=email_fn, delay=0, aud=audience_key, email_body=email_body)
    return {"id": log["id"], **counts}


async def recent(db, limit: int = 20) -> list[dict]:
    return await db.driver_announcements.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
