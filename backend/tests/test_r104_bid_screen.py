"""Driver bid screen: same-amount re-bid rejected, drivers see an open (first-name only) list of bids.
Runs in-process against an isolated throwaway database; push and email are replaced by recorders."""
import asyncio
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
import services.email as email_mod  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r104_bid_screen_test"
SENT = []
D1 = {"id": "d1", "role": "driver", "name": "Alice Smith", "email": "d1@example.com", "status": "active", "rating": 4.8,
      "review_count": 12, "profile_photo": "https://example.com/a.jpg", "phone": "07000000001"}
D2 = {"id": "d2", "role": "driver", "name": "Bob Jones", "email": "d2@example.com", "status": "active", "rating": 4.5, "phone": "07000000002"}
D3 = {"id": "d3", "role": "driver", "name": "Carl New", "email": "d3@example.com", "status": "pending"}
CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}
ADMIN = {"id": "a1", "role": "admin", "name": "Admin", "email": "a1@example.com", "status": "active"}
ALLOWED = {"first_name", "driver_photo", "driver_rating", "driver_review_count", "total_jobs", "verified_driver", "amount", "created_at", "is_mine"}
CUSTOMER_KEYS = {"id", "job_id", "driver_id", "driver_name", "driver_rating", "vehicle", "amount", "message", "eta_hours", "status",
                 "created_at", "verified_driver", "total_jobs", "driver_photo", "driver_review_count", "booking_fee", "customer_total"}


async def _record(*a, **k):
    SENT.append(a)


def run(fn, job_extra=None):
    async def go():
        SENT.clear()
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r104_bid_screen_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db, server.push_notification, email_mod.send_new_bid_email
        server.db, server.push_notification, email_mod.send_new_bid_email = db, _record, _record
        try:
            await db.users.insert_many([dict(u) for u in (D1, D2, D3, CUST, ADMIN)])
            await db.jobs.insert_one({"id": "j1", "title": "Sofa", "customer_id": "c1", "status": "posted",
                                      "pricing_type": "bidding", "vehicle_required": "small_van", **(job_extra or {})})
            await fn(db)
        finally:
            server.db, server.push_notification, email_mod.send_new_bid_email = old
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def bid(amount, msg=None):
    return server.BidCreate(amount=amount, message=msg)


def test_same_amount_rejected_different_amount_replaces():
    async def t(db):
        await server.submit_bid("j1", bid(120), user=D1)
        with pytest.raises(HTTPException) as e:
            await server.submit_bid("j1", bid(120.0), user=D1)
        assert e.value.status_code == 400
        assert e.value.detail == "Your new bid must be a different amount from your current bid."
        await server.submit_bid("j1", bid(110), user=D1)
        rows = await db.bids.find({"driver_id": "d1"}, {"_id": 0}).to_list(10)
        assert sorted((r["amount"], r["status"]) for r in rows) == [(110, "pending"), (120, "replaced")]
    run(t)


def test_rebid_after_withdraw_same_amount_allowed():
    async def t(db):
        await server.submit_bid("j1", bid(120), user=D1)
        await db.bids.update_many({"driver_id": "d1"}, {"$set": {"status": "withdrawn"}})
        await server.submit_bid("j1", bid(120), user=D1)
        assert await db.bids.count_documents({"driver_id": "d1", "status": "pending"}) == 1
    run(t)


def test_driver_view_only_allowed_fields():
    async def t(db):
        await server.submit_bid("j1", bid(150, "Happy to help"), user=D1)
        await server.submit_bid("j1", bid(140, "Can do Tuesday"), user=D2)
        out = await server.list_bids("j1", user=D1)
        assert [b["amount"] for b in out] == [140, 150]
        for b in out:
            assert set(b) == ALLOWED
        assert [b["first_name"] for b in out] == ["Bob", "Alice"]
        assert [b["is_mine"] for b in out] == [False, True]
        assert out[1]["driver_photo"] == "https://example.com/a.jpg" and out[0]["driver_photo"] is None
        flat = str(out)
        for secret in ("d2", "Jones", "Smith", "Can do Tuesday", "Happy to help", "07000000002", "booking_fee"):
            assert secret not in flat
    run(t)


def test_unapproved_driver_403_and_non_bidding_403():
    async def t(db):
        with pytest.raises(HTTPException) as e:
            await server.list_bids("j1", user=D3)
        assert e.value.status_code == 403
        await db.jobs.update_one({"id": "j1"}, {"$set": {"pricing_type": "fixed"}})
        with pytest.raises(HTTPException) as e2:
            await server.list_bids("j1", user=D1)
        assert e2.value.status_code == 403
    run(t)


def test_customer_and_admin_view_unchanged():
    async def t(db):
        await server.submit_bid("j1", bid(150, "Happy to help"), user=D1)
        await server.submit_bid("j1", bid(140), user=D2)
        for u in (CUST, ADMIN):
            out = await server.list_bids("j1", user=u)
            assert [b["amount"] for b in out] == [140, 150]
            for b in out:
                assert set(b) == CUSTOMER_KEYS, set(b) ^ CUSTOMER_KEYS
            expected = "Alice S." if u["role"] == "customer" else "Alice Smith"
            assert out[1]["driver_name"] == expected and out[1]["message"] == "Happy to help"
    run(t)


def test_phone_number_in_message_still_blocked():
    async def t(db):
        with pytest.raises(HTTPException) as e:
            await server.submit_bid("j1", bid(100, "call me on 07700 900123"), user=D1)
        assert e.value.status_code == 400 and "Contact details" in e.value.detail
        assert await db.bids.count_documents({}) == 0
    run(t)
