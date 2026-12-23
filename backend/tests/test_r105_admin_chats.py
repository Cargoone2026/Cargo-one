"""Admin read-only job chats view + audit log. Isolated throwaway database; push and email replaced by recorders."""
import asyncio
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r105_admin_chats_test"
ADMIN = {"id": "a1", "role": "admin", "name": "Ada Admin", "email": "a1@example.com", "status": "active"}
CUST = {"id": "c1", "role": "customer", "name": "Cara Brown", "email": "c1@example.com", "status": "active"}
DRV = {"id": "d1", "role": "driver", "name": "Dan Smith", "email": "d1@example.com", "status": "active"}


async def _noop(*a, **k):
    return None


def run(fn):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r105_admin_chats_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db, server.push_notification
        server.db, server.push_notification = db, _noop
        try:
            await db.users.insert_many([dict(u, password_hash="x") for u in (ADMIN, CUST, DRV)])
            await db.jobs.insert_one({"id": "j1", "title": "Sofa", "customer_id": "c1", "status": "accepted", "pricing_type": "bidding"})
            await db.jobs.insert_one({"id": "j2", "title": "Empty", "customer_id": "c1", "status": "posted", "pricing_type": "bidding"})
            await db.bid_chat_threads.insert_one({"id": "t1", "job_id": "j1", "driver_id": "d1", "created_at": "2026-12-01T10:00:00"})
            await db.bid_chat_messages.insert_many([
                {"id": "m2", "thread_id": "t1", "job_id": "j1", "sender_id": "d1", "sender_role": "driver", "text": "call me 07700900123",
                 "blocked": True, "block_source": "filter", "block_reason": "Contact details or off-platform request", "created_at": "2026-12-01T10:02:00"},
                {"id": "m1", "thread_id": "t1", "job_id": "j1", "sender_id": "c1", "sender_role": "customer", "text": "Is Tuesday ok?",
                 "blocked": False, "block_reason": None, "created_at": "2026-12-01T10:01:00"},
            ])
            await db.bookings.insert_one({"id": "b1", "job_id": "j1", "customer_id": "c1", "driver_id": "d1", "payment_status": "paid"})
            await db.messages.insert_many([
                {"id": "x2", "booking_id": "b1", "sender_id": "c1", "sender_name": "Cara Brown", "text": "Thanks!", "created_at": "2026-12-02T09:05:00"},
                {"id": "x1", "booking_id": "b1", "sender_id": "d1", "sender_name": "Dan Smith", "text": "On my way", "created_at": "2026-12-02T09:00:00"},
            ])
            await fn(db)
        finally:
            server.db, server.push_notification = old
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def test_admin_gets_chats_first_names_blocked_and_time_order():
    async def t(db):
        out = await server.admin_job_chats("j1", user=ADMIN)
        [th] = out["bid_chats"]
        assert th["driver_name"] == "Dan"
        assert [m["text"] for m in th["messages"]] == ["Is Tuesday ok?", "call me 07700900123"]
        assert [(m["sender_role"], m["sender_name"]) for m in th["messages"]] == [("customer", "Cara"), ("driver", "Dan")]
        blocked = th["messages"][1]
        assert blocked["blocked"] is True and blocked["block_reason"] == "Contact details or off-platform request"
        assert [(m["sender_role"], m["sender_name"], m["text"]) for m in out["booking_messages"]] == [
            ("driver", "Dan", "On my way"), ("customer", "Cara", "Thanks!")]
        flat = str(out)
        for secret in ("Brown", "Smith", "password", "x@", "c1@example.com"):
            assert secret not in flat
        empty = await server.admin_job_chats("j2", user=ADMIN)
        assert empty == {"bid_chats": [], "booking_messages": []}
    run(t)


def test_each_view_writes_one_audit_record_and_is_listed():
    async def t(db):
        await server.admin_job_chats("j1", user=ADMIN)
        assert await db.admin_chat_views.count_documents({"job_id": "j1"}) == 1
        await server.admin_job_chats("j1", user=ADMIN)
        assert await db.admin_chat_views.count_documents({"job_id": "j1"}) == 2
        views = await server.admin_chat_views("j1", user=ADMIN)
        assert len(views) == 2 and views[0]["viewed_at"] >= views[1]["viewed_at"]
        assert set(views[0]) == {"id", "admin_id", "admin_email", "job_id", "viewed_at"}
        assert views[0]["admin_id"] == "a1" and views[0]["admin_email"] == "a1@example.com"
    run(t)


def test_audit_written_before_messages_returned():
    async def t(db):
        from motor.motor_asyncio import AsyncIOMotorCollection
        real = AsyncIOMotorCollection.find

        def boom(self, *a, **k):
            if self.name == "bid_chat_threads":
                raise RuntimeError("stop after audit")
            return real(self, *a, **k)
        AsyncIOMotorCollection.find = boom
        try:
            with pytest.raises(RuntimeError):
                await server.admin_job_chats("j1", user=ADMIN)
        finally:
            AsyncIOMotorCollection.find = real
        assert await db.admin_chat_views.count_documents({"job_id": "j1"}) == 1
    run(t)


def test_non_admin_403_on_both_endpoints():
    from fastapi.testclient import TestClient
    client = TestClient(server.app)
    try:
        for u in (CUST, DRV):
            server.app.dependency_overrides[server.get_current_user] = lambda u=u: u
            assert client.get("/api/admin/jobs/j1/chats").status_code == 403
            assert client.get("/api/admin/chat-views", params={"job_id": "j1"}).status_code == 403
    finally:
        server.app.dependency_overrides.clear()
