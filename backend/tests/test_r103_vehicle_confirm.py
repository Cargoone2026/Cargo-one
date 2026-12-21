"""Bids on a job whose vehicle looks bigger than the driver's record the driver's confirm tick.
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

TEST_DB = os.environ["DB_NAME"] + "_r103_vehicle_confirm_test"
SENT = []
DRIVER = {"id": "d1", "role": "driver", "name": "Dan", "email": "d1@example.com", "status": "active",
          "admin_vehicle_tags": ["small_van"]}
CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}


async def _record(*a, **k):
    SENT.append(a)


def run(job_extra, fn):
    async def go():
        SENT.clear()
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r103_vehicle_confirm_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db, server.push_notification, email_mod.send_new_bid_email
        server.db, server.push_notification, email_mod.send_new_bid_email = db, _record, _record
        try:
            await db.users.insert_many([dict(DRIVER), dict(CUST)])
            await db.jobs.insert_one({"id": "j1", "title": "Pallets", "customer_id": "c1", "status": "posted",
                                      "pricing_type": "bidding", "vehicle_required": "7_5_tonne", **job_extra})
            await fn(db)
        finally:
            server.db, server.push_notification, email_mod.send_new_bid_email = old
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def test_confirmed_bid_stores_warning_and_flag():
    async def t(db):
        await server.submit_bid("j1", server.BidCreate(amount=200, vehicle_warning_confirmed=True), user=DRIVER)
        bid = await db.bids.find_one({"job_id": "j1"})
        assert "7_5_tonne" in bid["vehicle_warning"] and bid["vehicle_warning_confirmed"] is True
        assert SENT, "push/email go to recorders only"
    run({}, t)


def test_bid_without_flag_still_accepted_and_stored_false():
    async def t(db):
        await server.submit_bid("j1", server.BidCreate(amount=200), user=DRIVER)
        bid = await db.bids.find_one({"job_id": "j1"})
        assert bid["vehicle_warning"] and bid["vehicle_warning_confirmed"] is False
    run({}, t)


def test_no_warning_no_fields():
    async def t(db):
        big = {**DRIVER, "admin_vehicle_tags": ["hgv"]}
        await server.submit_bid("j1", server.BidCreate(amount=200), user=big)
        bid = await db.bids.find_one({"job_id": "j1"})
        assert "vehicle_warning" not in bid and "vehicle_warning_confirmed" not in bid
    run({}, t)


def test_specialist_job_still_blocks_non_matching_driver():
    async def t(db):
        with pytest.raises(HTTPException) as e:
            await server.submit_bid("j1", server.BidCreate(amount=200, vehicle_warning_confirmed=True), user=DRIVER)
        assert e.value.status_code == 403
        assert await db.bids.count_documents({}) == 0
    run({"specialist": {"required_tags": ["car_transporter"], "vehicle_label": "car transporter"}}, t)
