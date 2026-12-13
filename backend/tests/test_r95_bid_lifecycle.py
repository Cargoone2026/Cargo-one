"""Bid lifecycle: replace / withdraw / admin remove / customer filter / my-bids.
Runs in-process against an isolated throwaway database; push and email are replaced by recorders."""
import asyncio
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import email as email_svc  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r95_bids_test"
SENT = {"push": [], "email": []}

CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}
D1 = {"id": "d1", "role": "driver", "name": "Dan", "email": "d1@example.com", "status": "active", "rating": 5.0}
D2 = {"id": "d2", "role": "driver", "name": "Eve", "email": "d2@example.com", "status": "active", "rating": 4.8}
ADMIN = {"id": "a1", "role": "admin", "name": "Admin", "email": "a1@example.com", "status": "active"}


async def _push(*a, **k):
    SENT["push"].append(a)


async def _email(*a, **k):
    SENT["email"].append(k)
    return {"status": "skipped"}


def run(fn):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r95_bids_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old_db, old_push, old_email = server.db, server.push_notification, email_svc.send_new_bid_email
        server.db, server.push_notification, email_svc.send_new_bid_email = db, _push, _email
        try:
            await db.users.insert_many([dict(u) for u in (CUST, D1, D2, ADMIN)])
            await db.jobs.insert_one({"id": "j1", "title": "Sofa", "customer_id": "c1", "pricing_type": "bidding",
                                      "status": "posted", "pickup_town": "Leeds", "dropoff_town": "York", "deleted_at": None})
            await fn(db)
        finally:
            server.db, server.push_notification, email_svc.send_new_bid_email = old_db, old_push, old_email
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


async def bid(amount, driver=D1):
    return await server.submit_bid("j1", server.BidCreate(amount=amount), user=driver)


def test_rebid_replaces_and_customer_sees_one():
    async def t(db):
        b1 = await bid(100)
        b2 = await bid(90)
        old = await db.bids.find_one({"id": b1["id"]})
        assert old["status"] == "replaced" and old["replaced_by_bid_id"] == b2["id"] and old["replaced_at"]
        vis = await server.list_bids("j1", user=CUST)
        assert [b["id"] for b in vis] == [b2["id"]]
        live = await server.driver_my_live_bid("j1", user=D1)
        assert live["bid"]["id"] == b2["id"]
        ov = await server.admin_jobs_overview(_=ADMIN)
        rows = ov if isinstance(ov, list) else ov.get("jobs", [])
        assert next(r for r in rows if r["id"] == "j1")["bids_count"] == 1
        mine = await server.driver_my_bids(user=D1)
        assert [m["display_status"] for m in mine] == ["pending", "replaced"]
    run(t)


def test_withdraw_hides_and_driver_can_bid_again():
    async def t(db):
        b1 = await bid(100)
        await bid(120, D2)
        r = await server.driver_withdraw_bid(b1["id"], user=D1)
        assert r["status"] == "withdrawn"
        assert [b["driver_id"] for b in await server.list_bids("j1", user=CUST)] == ["d2"]
        with pytest.raises(HTTPException) as e:
            await server.driver_withdraw_bid(b1["id"], user=D1)
        assert e.value.status_code == 409
        with pytest.raises(HTTPException) as e:
            await server.driver_withdraw_bid(b1["id"], user=D2)
        assert e.value.status_code == 404
        b3 = await bid(95)
        assert {b["id"] for b in await server.list_bids("j1", user=CUST)} == {b3["id"], (await db.bids.find_one({"driver_id": "d2"}))["id"]}
        mine = await server.driver_my_bids(user=D1)
        assert [m["display_status"] for m in mine] == ["pending", "withdrawn"]
    run(t)


def test_blocked_after_booking():
    async def t(db):
        b1 = await bid(100)
        b2 = await bid(80, D2)
        await server.accept_bid(b2["id"], user=CUST)
        with pytest.raises(HTTPException) as e:
            await server.driver_withdraw_bid(b1["id"], user=D1)
        assert e.value.status_code == 400 and e.value.detail == "This bid can't be withdrawn because the job is already booked."
        with pytest.raises(HTTPException):
            await bid(70)
        with pytest.raises(HTTPException):
            await server.admin_remove_bid(b1["id"], server.AdminBidRemoveIn(reason="Duplicate bid"), admin=ADMIN)
    run(t)


def test_admin_remove_reason_and_driver_view_hides_note():
    async def t(db):
        b1 = await bid(100)
        with pytest.raises(HTTPException):
            await server.admin_remove_bid(b1["id"], server.AdminBidRemoveIn(reason="Nope"), admin=ADMIN)
        with pytest.raises(HTTPException):
            await server.admin_remove_bid(b1["id"], server.AdminBidRemoveIn(reason="Other"), admin=ADMIN)
        with pytest.raises(HTTPException):
            await server.admin_remove_bid(b1["id"], server.AdminBidRemoveIn(reason="Duplicate bid", note="x" * 301), admin=ADMIN)
        pushes = len(SENT["push"]); emails = len(SENT["email"])
        r = await server.admin_remove_bid(b1["id"], server.AdminBidRemoveIn(reason="Vehicle not suitable for this load", note="internal"), admin=ADMIN)
        assert r["status"] == "removed_by_admin" and r["removed_by"] == "a1" and r["remove_note"] == "internal"
        assert len(SENT["push"]) == pushes and len(SENT["email"]) == emails
        assert await server.list_bids("j1", user=CUST) == []
        det = await server.admin_job_detail("j1", _=ADMIN)
        assert det["bids"][0]["display_status"] == "removed_by_admin"
        mine = (await server.driver_my_bids(user=D1))[0]
        assert mine["display_status"] == "removed_by_admin" and mine["remove_reason"] == "Vehicle not suitable for this load"
        assert "remove_note" not in mine and "removed_by" not in mine
    run(t)


def test_old_duplicates_and_missing_status():
    async def t(db):
        await db.bids.insert_many([
            {"id": "o1", "job_id": "j1", "driver_id": "d1", "driver_name": "Dan", "amount": 100, "status": "pending", "created_at": "2026-01-01T00:00:00+00:00"},
            {"id": "o2", "job_id": "j1", "driver_id": "d1", "driver_name": "Dan", "amount": 95, "status": "pending", "created_at": "2026-01-02T00:00:00+00:00"},
            {"id": "o3", "job_id": "j1", "driver_id": "d1", "driver_name": "Dan", "amount": 90, "status": "pending", "created_at": "2026-01-03T00:00:00+00:00"},
            {"id": "o4", "job_id": "j1", "driver_id": "d2", "driver_name": "Eve", "amount": 110, "created_at": "2026-01-01T00:00:00+00:00"},
        ])
        vis = await server.list_bids("j1", user=CUST)
        assert sorted(b["id"] for b in vis) == ["o3", "o4"]
        assert len((await server.admin_job_detail("j1", _=ADMIN))["bids"]) == 4
        ov = await server.admin_jobs_overview(_=ADMIN)
        rows = ov if isinstance(ov, list) else ov.get("jobs", [])
        assert next(r for r in rows if r["id"] == "j1")["bids_count"] == 2  # one per driver; o4 has no status and counts as active
        assert (await db.bids.find_one({"id": "o1"}))["status"] == "pending"  # stored data untouched
        assert (await server.driver_my_live_bid("j1", user=D2))["bid"]["id"] == "o4"
    run(t)


def test_no_real_notifications_sent():
    assert all(e.get("customer", {}).get("email", "").endswith("@example.com") for e in SENT["email"])
