"""Message users by group. Push and email are mocked; service tests use an isolated throwaway database."""
import asyncio
import os
from datetime import datetime, timedelta, timezone

import pytest
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

from services import driver_announcements as ann  # noqa: E402
from services import email as email_svc  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r102_message_users_test"
TOKEN = "ExponentPushToken[r102]"


def run(coro):
    return asyncio.get_event_loop_policy().new_event_loop().run_until_complete(coro)


def _u(i, **kw):
    base = {"id": i, "name": f"{i.title()} Smith", "email": f"{i}@real-user.co.uk", "role": "driver", "status": "active", "deleted_at": None}
    base.update(kw)
    return base


async def _fresh_db():
    client = AsyncIOMotorClient(os.environ["MONGO_URL"])
    assert TEST_DB.endswith("_r102_message_users_test")
    await client.drop_database(TEST_DB)
    db = client[TEST_DB]
    await db.users.insert_many([
        _u("approved", push_tokens=[{"token": TOKEN}]),
        _u("approvedout", announcement_opt_out=True),
        _u("reviewdocs", status="pending"),
        _u("changesdocs", status="changes_requested"),
        _u("nodocs", status="pending"),
        _u("changesnodocs", status="changes_requested"),
        _u("reviewout", status="pending", announcement_opt_out=True),
        _u("cust", role="customer"),
        _u("custdupe", role="customer", email="CUST@real-user.co.uk"),
        _u("custout", role="customer", announcement_opt_out=True),
        _u("custsusp", role="customer", status="suspended"),
        _u("custdel", role="customer", deleted_at="2026-01-01T00:00:00+00:00"),
        _u("custtest", role="customer", is_test=True),
        _u("custmail", role="customer", email="custmail@example.com"),
        _u("drvsusp", status="suspended"),
    ])
    await db.documents.insert_many([
        {"id": "d1", "user_id": "reviewdocs", "doc_type": "licence"},
        {"id": "d2", "user_id": "changesdocs", "doc_type": "insurance"},
        {"id": "d3", "user_id": "reviewout", "doc_type": "licence"},
    ])
    return client, db


class Recorder:
    def __init__(self):
        self.push, self.email = [], []

    async def push_fn(self, user_id, title, body, data):
        self.push.append(user_id)
        return {"sent": 1, "failed": 0}

    async def email_fn(self, db, *, user, title, body, unsubscribe_token=None):
        self.email.append((user["id"], body, unsubscribe_token))
        return {"status": "sent"}


async def _send(db, rec, aud, title="Update", body="New app.", email_body=None):
    tasks = []
    res = await ann.start_send(db, title=title, body=body, send_push=True, send_email=True, admin_id="admin1",
                               push_fn=rec.push_fn, email_fn=rec.email_fn, audience_key=aud, email_body=email_body,
                               spawn=lambda c: tasks.append(asyncio.ensure_future(c)))
    await asyncio.gather(*tasks)
    return res


def _with_db(fn):
    async def go():
        client, db = await _fresh_db()
        ann.SEND_DELAY_S = 0
        try:
            await fn(db)
        finally:
            await client.drop_database(TEST_DB)
    run(go())


def test_each_audience_and_exclusions():
    async def t(db):
        ids = lambda users: sorted(u["id"] for u in users)  # noqa: E731
        assert ids(await ann.audience(db, "approved_drivers")) == ["approved", "approvedout"]
        assert ids(await ann.audience(db, "drivers_in_review")) == ["changesdocs", "reviewdocs"]
        assert ids(await ann.audience(db, "drivers_no_documents")) == ["nodocs"]
        assert ids(await ann.audience(db, "customers")) == ["cust"]
        counts = await ann.all_counts(db)
        assert counts["approved_drivers"] == {"recipients": 2, "with_push_token": 1, "with_email": 1, "opted_out": 1}
        assert counts["drivers_in_review"]["opted_out"] == 1 and counts["customers"]["opted_out"] == 1
    _with_db(t)


def test_opted_out_approved_driver_gets_push_not_email():
    async def t(db):
        rec = Recorder()
        await _send(db, rec, "approved_drivers")
        assert sorted(rec.push) == ["approved", "approvedout"]
        assert [e[0] for e in rec.email] == ["approved"] and rec.email[0][2] is None
        log = await db.driver_announcements.find_one({}, {"_id": 0})
        assert log["audience"] == "approved_drivers" and log["skipped_opt_out"] == 1
        assert (log["recipients"], log["pushed"], log["emailed"], log["failed"], log["status"]) == (2, 2, 1, 0, "done")
    _with_db(t)


def test_dedupe_by_lower_case_email_and_email_body():
    async def t(db):
        rec = Recorder()
        await _send(db, rec, "customers", email_body="Longer email text.")
        assert rec.push == ["cust"] and len(rec.email) == 1 and rec.email[0][1] == "Longer email text."
    _with_db(t)


def test_unsubscribe_token_and_endpoint_logic():
    async def t(db):
        rec = Recorder()
        await _send(db, rec, "customers")
        token = rec.email[0][2]
        user = await db.users.find_one({"id": "cust"})
        assert token and token == user["announcement_unsub_token"] and token != "cust" and len(token) >= 24
        assert not await ann.unsubscribe(db, "wrong-token-123456789")
        assert not await ann.unsubscribe(db, None)
        assert await ann.unsubscribe(db, token)
        user = await db.users.find_one({"id": "cust"})
        assert user["announcement_opt_out"] is True and user["announcement_opt_out_at"]
        assert await ann.audience(db, "customers") == []
    _with_db(t)


def test_cooldown_is_per_audience():
    async def t(db):
        rec = Recorder()
        await _send(db, rec, "drivers_in_review")
        await _send(db, rec, "customers")
        with pytest.raises(ann.AnnouncementBlocked) as e:
            await _send(db, rec, "drivers_in_review", title="Other", body="Other")
        assert e.value.status == 429
        old = (datetime.now(timezone.utc) - timedelta(hours=13)).isoformat()
        await db.driver_announcements.update_many({}, {"$set": {"created_at": old}})
        with pytest.raises(ann.AnnouncementBlocked) as e:
            await _send(db, rec, "customers")
        assert e.value.status == 409
    _with_db(t)


def test_rate_limited_email_is_retried_once():
    async def t(db):
        calls = []

        async def email_fn(db, *, user, title, body, unsubscribe_token=None):
            calls.append(user["id"])
            return {"status": "failed", "error": "429 Too many requests"} if len(calls) == 1 else {"status": "sent"}
        ann.RATE_LIMIT_WAIT_S = 0
        tasks = []
        await ann.start_send(db, title="T", body="B", send_push=False, send_email=True, admin_id="a", push_fn=None,
                             email_fn=email_fn, audience_key="customers", spawn=lambda c: tasks.append(asyncio.ensure_future(c)))
        await asyncio.gather(*tasks)
        log = await db.driver_announcements.find_one({}, {"_id": 0})
        assert calls == ["cust", "cust"] and log["emailed"] == 1 and log["failed"] == 0
    _with_db(t)


def test_test_send_only_goes_to_admin_and_skips_cooldown():
    async def t(db):
        await db.users.insert_one(_u("admin1", role="admin", name="Ada Admin"))
        rec = Recorder()
        res = await ann.send_test(db, admin={"id": "admin1"}, title="T", body="B", send_push=True, send_email=True,
                                  push_fn=rec.push_fn, email_fn=rec.email_fn, audience_key="customers")
        assert rec.push == ["admin1"] and [e[0] for e in rec.email] == ["admin1"] and rec.email[0][2]
        assert res["emailed"] == 1
        assert (await db.driver_announcements.find_one({}, {"_id": 0}))["test"] is True
        await _send(db, Recorder(), "customers", title="T", body="B")
    _with_db(t)


def test_email_format_and_unsubscribe_footer(monkeypatch):
    calls = []

    async def fake_send(db, **kw):
        calls.append(kw)
        return {"status": "sent"}
    monkeypatch.setattr(email_svc, "_send_and_log", fake_send)
    run(email_svc.send_driver_announcement(None, user={"id": "c", "name": "Sam Jones", "email": "sam@real-user.co.uk"},
                                           title="App update", body="Update the app.", unsubscribe_token="tok-abcdefghijklmnop"))
    run(email_svc.send_driver_announcement(None, user={"id": "d", "name": "", "email": "dee@real-user.co.uk"},
                                           title="App update", body="Thanks.\nCargoOne Team"))
    cust, drv = calls
    assert cust["text"].startswith("Hello Sam,") and cust["text"].count("Kind regards,\nCargoOne Team") == 1
    assert "Hello Sam," in cust["html"] and "Kind regards,<br>CargoOne Team" in cust["html"]
    assert "Unsubscribe from updates" in cust["html"] and "/announcements/unsubscribe?token=tok-abcdefghijklmnop" in cust["html"]
    assert "/api/announcements/unsubscribe?token=tok-abcdefghijklmnop" in cust["headers"]["List-Unsubscribe"]
    assert cust["headers"]["List-Unsubscribe-Post"] == "List-Unsubscribe=One-Click"
    assert cust["reply_to"] == "admin@cargoone.co.uk"
    assert drv["text"].startswith("Hello there,") and "Kind regards" not in drv["text"]
    assert "Unsubscribe from updates" not in drv["html"] and drv["headers"] is None
