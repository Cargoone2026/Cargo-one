"""Admin driver announcements. Push and email are mocked; service tests use an isolated throwaway database."""
import asyncio
import os
from datetime import datetime, timedelta, timezone

import pytest
import requests
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))

from services import driver_announcements as ann  # noqa: E402
from services import email as email_svc  # noqa: E402

API = os.environ.get("REACT_APP_BACKEND_URL", "https://cargo-repo-bridge.preview.emergentagent.com").rstrip("/") + "/api"
TEST_DB = os.environ["DB_NAME"] + "_r93_announce_test"
TOKEN = "ExponentPushToken[r93]"


def run(coro):
    return asyncio.get_event_loop_policy().new_event_loop().run_until_complete(coro)


async def _fresh_db():
    client = AsyncIOMotorClient(os.environ["MONGO_URL"])
    await client.drop_database(TEST_DB)
    db = client[TEST_DB]
    def u(i, **kw):
        base = {"id": i, "name": i, "email": f"{i}@real-driver.co.uk", "role": "driver", "status": "active", "deleted_at": None}
        base.update(kw)
        return base
    await db.users.insert_many([
        u("ok1", push_tokens=[{"token": TOKEN}]),
        u("ok2"),
        u("pending", status="pending"),
        u("changes", status="changes_requested"),
        u("suspended", status="suspended"),
        u("deleted", deleted_at="2026-01-01T00:00:00+00:00"),
        u("flagged", is_test=True),
        u("testmail", email="testmail@example.com"),
        u("cust", role="customer"),
    ])
    return client, db


class Recorder:
    def __init__(self):
        self.push, self.email = [], []

    async def push_fn(self, user_id, title, body, data):
        self.push.append((user_id, title, body, data))

    async def email_fn(self, db, *, user, title, body):
        self.email.append((user["email"], title, body))
        return {"status": "sent"}


async def _send(db, rec, title="Hello drivers", body="Stay online.", push=True, mail=True):
    tasks = []
    res = await ann.start_send(db, title=title, body=body, send_push=push, send_email=mail, admin_id="admin1",
                               push_fn=rec.push_fn, email_fn=rec.email_fn, spawn=lambda c: tasks.append(asyncio.ensure_future(c)))
    await asyncio.gather(*tasks)
    return res


def test_preview_counts_only_approved_and_sends_nothing():
    async def go():
        client, db = await _fresh_db()
        try:
            assert await ann.preview(db) == {"recipients": 2, "with_push_token": 1, "with_email": 2}
            assert await db.driver_announcements.count_documents({}) == 0
        finally:
            await client.drop_database(TEST_DB)
    run(go())


def test_send_reaches_only_approved_one_email_each_and_logs():
    async def go():
        client, db = await _fresh_db()
        ann.SEND_DELAY_S = 0
        try:
            rec = Recorder()
            res = await _send(db, rec)
            assert res["queued"] == 2
            assert sorted(p[0] for p in rec.push) == ["ok1", "ok2"]
            assert all(p[3] == {"type": "admin_announcement"} for p in rec.push)
            assert sorted(e[0] for e in rec.email) == ["ok1@real-driver.co.uk", "ok2@real-driver.co.uk"]
            log = await db.driver_announcements.find_one({}, {"_id": 0})
            assert log["recipients"] == 2 and log["pushed"] == 1 and log["notified"] == 2 and log["emailed"] == 2
            assert log["sent_by"] == "admin1" and log["status"] == "done"
            assert not any(k in log for k in ("phone", "push_tokens", "token"))
        finally:
            await client.drop_database(TEST_DB)
    run(go())


def test_second_send_within_12h_is_429_and_duplicate_is_refused():
    async def go():
        client, db = await _fresh_db()
        try:
            rec = Recorder()
            await _send(db, rec)
            with pytest.raises(ann.AnnouncementBlocked) as e:
                await _send(db, rec, title="Another", body="Different")
            assert e.value.status == 429
            old = (datetime.now(timezone.utc) - timedelta(hours=13)).isoformat()
            await db.driver_announcements.update_many({}, {"$set": {"created_at": old}})
            with pytest.raises(ann.AnnouncementBlocked) as e:
                await _send(db, rec)
            assert e.value.status == 409
            assert len(rec.push) == 2
            await _send(db, rec, title="Another", body="Different")
            assert len(rec.push) == 4
        finally:
            await client.drop_database(TEST_DB)
    run(go())


def test_email_is_single_recipient_with_reply_to(monkeypatch):
    calls = []

    async def fake_send(db, **kw):
        calls.append(kw)
        return {"status": "sent"}

    monkeypatch.setattr(email_svc, "_send_and_log", fake_send)
    run(email_svc.send_driver_announcement(None, user={"id": "d1", "name": "Sam", "email": "sam@real-driver.co.uk"},
                                           title="New jobs", body="Stay online."))
    assert len(calls) == 1
    assert calls[0]["to"] == "sam@real-driver.co.uk" and isinstance(calls[0]["to"], str)
    assert calls[0]["reply_to"] == "admin@cargoone.co.uk" and calls[0]["subject"] == "New jobs"
    assert "CargoOne Team" in calls[0]["text"]


def _login(email, password):
    r = requests.post(f"{API}/auth/login", json={"email": email, "password": password}, timeout=15)
    assert r.status_code == 200, r.text
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


BODY = {"title": "T", "body": "B", "send_push": True, "send_email": False}


def test_non_admin_blocked_on_all_endpoints():
    for headers in ({}, _login("testcustomer@example.com", "CustomerTest12345!")):
        assert requests.post(f"{API}/admin/driver-announcements/preview", json=BODY, headers=headers, timeout=15).status_code in (401, 403)
        assert requests.post(f"{API}/admin/driver-announcements/send", json=BODY, headers=headers, timeout=15).status_code in (401, 403)
        assert requests.get(f"{API}/admin/driver-announcements", headers=headers, timeout=15).status_code in (401, 403)


def test_length_limits_and_required_enforced():
    h = _login("admin@example.com", "Vc9O0sNDGR6SfzKDaa0L1lhp")
    for bad in ({"title": "x" * 61, "body": "ok"}, {"title": "ok", "body": "y" * 201}, {"title": "   ", "body": "ok"}, {"title": "ok", "body": ""}):
        for path in ("preview", "send"):
            assert requests.post(f"{API}/admin/driver-announcements/{path}", json=bad, headers=h, timeout=15).status_code == 422
    r = requests.post(f"{API}/admin/driver-announcements/preview", json={"title": "x" * 60, "body": "y" * 200}, headers=h, timeout=15)
    assert r.status_code == 200 and set(r.json()) == {"recipients", "with_push_token", "with_email"}
    assert requests.get(f"{API}/admin/driver-announcements", headers=h, timeout=15).status_code == 200
