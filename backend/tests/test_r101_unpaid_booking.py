"""Drivers can't start, progress or upload proof of delivery until the booking fee is paid.
Runs in-process against an isolated throwaway database; push is replaced by a recorder."""
import asyncio
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r101_unpaid_test"
PUSHES = []
DRIVER = {"id": "d1", "role": "driver", "name": "Dan", "email": "d1@example.com", "status": "active"}
CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}


async def _push(*a, **k):
    PUSHES.append(a)


def run(payment_status, fn):
    async def go():
        PUSHES.clear()
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r101_unpaid_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old_db, old_push = server.db, server.push_notification
        server.db, server.push_notification = db, _push
        try:
            await db.users.insert_many([dict(DRIVER), dict(CUST)])
            await db.jobs.insert_one({"id": "j1", "title": "Sofa", "customer_id": "c1", "status": "accepted",
                                      "assigned_driver_id": "d1", "pickup_lat": 51.4994796, "pickup_lng": -0.1248094,
                                      "dropoff_lat": 52.4523821, "dropoff_lng": -1.7435071, "distance_miles": 117.1,
                                      "duration_minutes": 137, "recommended_vehicle": "Large van",
                                      "pickup_postcode": "SW1A 0AA", "dropoff_postcode": "b261ab"})
            await db.bookings.insert_one({"id": "b1", "job_id": "j1", "customer_id": "c1", "driver_id": "d1",
                                          "status": "accepted", "payment_status": payment_status})
            await fn(db)
        finally:
            server.db, server.push_notification = old_db, old_push
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def test_unpaid_driver_is_refused():
    async def t(db):
        for status in ("travelling", "arrived", "collected", "on_route", "delivered"):
            with pytest.raises(HTTPException) as e:
                await server.update_booking_status("b1", server.StatusUpdate(status=status), user=DRIVER)
            assert e.value.status_code == 409 and "booking fee" in e.value.detail
        with pytest.raises(HTTPException) as e:
            await server.upload_pod("b1", server.PODUpload(), user=DRIVER)
        assert e.value.status_code == 409
        assert (await db.bookings.find_one({"id": "b1"}))["status"] == "accepted"
        assert await db.pods.count_documents({}) == 0 and PUSHES == []
    run("pending", t)


def test_paid_driver_can_start():
    async def t(db):
        await server.update_booking_status("b1", server.StatusUpdate(status="travelling"), user=DRIVER)
        assert (await db.bookings.find_one({"id": "b1"}))["status"] == "travelling"
    run("paid", t)


def test_exact_point_hidden_from_driver_until_paid():
    async def unpaid(db):
        assert (await server.get_booking("b1", user=DRIVER))["job"]["pickup_lat"] == 51.5
        assert (await server.get_booking("b1", user=CUST))["job"]["pickup_lat"] == 51.4994796

    async def paid(db):
        assert (await server.get_booking("b1", user=DRIVER))["job"]["pickup_lat"] == 51.4994796
    run("pending", unpaid)
    run("paid", paid)


def test_driver_sees_half_the_postcode_until_paid():
    async def unpaid(db):
        for job in ((await server.get_booking("b1", user=DRIVER))["job"], await server.get_job("j1", user=DRIVER),
                    (await server.my_bookings(user=DRIVER))[0]["job"]):
            assert (job["pickup_postcode"], job["dropoff_postcode"]) == ("SW1A", "B26")
        for job in ((await server.get_booking("b1", user=CUST))["job"], await server.get_job("j1", user=CUST),
                    (await server.my_bookings(user=CUST))[0]["job"]):
            assert job["pickup_postcode"] == "SW1A 0AA"

    async def paid(db):
        assert (await server.get_booking("b1", user=DRIVER))["job"]["pickup_postcode"] == "SW1A 0AA"
    run("pending", unpaid)
    run("paid", paid)
