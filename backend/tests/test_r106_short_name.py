"""Customers see "First L." for drivers until a paid booking between them exists. Isolated throwaway DB; push/email recorded."""
import asyncio
import os

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
import services.email as email_mod  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r106_short_name_test"
PUSH, EMAIL = [], []
D1 = {"id": "d1", "role": "driver", "name": "Mohamed Dridi Houri", "email": "d1@example.com", "status": "active", "rating": 4.8}
D2 = {"id": "d2", "role": "driver", "name": "Klevis", "email": "d2@example.com", "status": "active", "rating": 4.5}
CUST = {"id": "c1", "role": "customer", "name": "Cara Brown", "email": "c1@example.com", "status": "active"}
ADMIN = {"id": "a1", "role": "admin", "name": "Ada Admin", "email": "a1@example.com", "status": "active"}


async def _push(uid, title, body, data=None):
    PUSH.append((uid, title, body))


async def _email(db, **k):
    EMAIL.append(k["driver"]["name"])


def run(fn):
    async def go():
        PUSH.clear(); EMAIL.clear()
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r106_short_name_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db, server.push_notification, email_mod.send_new_bid_email
        server.db, server.push_notification, email_mod.send_new_bid_email = db, _push, _email
        try:
            await db.users.insert_many([dict(u, password_hash="x") for u in (D1, D2, CUST, ADMIN)])
            await db.jobs.insert_one({"id": "j1", "title": "Sofa", "customer_id": "c1", "status": "posted",
                                      "pricing_type": "bidding", "vehicle_required": "small_van"})
            await fn(db)
        finally:
            server.db, server.push_notification, email_mod.send_new_bid_email = old
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def test_short_name_rule():
    assert server.short_name("Mohamed Dridi Houri") == "Mohamed H."
    assert server.short_name("Angus Archibald") == "Angus A."
    assert server.short_name("Klevis") == "Klevis"
    assert server.short_name("") == "Driver" and server.short_name(None) == "Driver"


def test_bids_list_short_for_customer_full_for_admin_db_unchanged():
    async def t(db):
        await server.submit_bid("j1", server.BidCreate(amount=120), user=D1)
        await server.submit_bid("j1", server.BidCreate(amount=110), user=D2)
        cust = await server.list_bids("j1", user=CUST)
        assert sorted(b["driver_name"] for b in cust) == ["Klevis", "Mohamed H."]
        adm = await server.list_bids("j1", user=ADMIN)
        assert sorted(b["driver_name"] for b in adm) == ["Klevis", "Mohamed Dridi Houri"]
        assert sorted(b["driver_name"] for b in await db.bids.find({}, {"_id": 0}).to_list(10)) == ["Klevis", "Mohamed Dridi Houri"]
        assert (await db.users.find_one({"id": "d1"}))["name"] == "Mohamed Dridi Houri"
        drv = await server.list_bids("j1", user=D2)
        assert [b["first_name"] for b in drv] == ["Klevis", "Mohamed"]
    run(t)


def test_push_and_email_use_short_name():
    async def t(db):
        await server.submit_bid("j1", server.BidCreate(amount=120), user=D1)
        assert PUSH[-1][2] == "Mohamed H. bid £120.00 on your Sofa job."
        assert EMAIL[-1] == "Mohamed H."
    run(t)


def test_bid_chat_summary_short_for_customer_full_for_admin():
    async def t(db):
        job = await db.jobs.find_one({"id": "j1"}, {"_id": 0})
        thread = {"id": "t1", "job_id": "j1", "driver_id": "d1"}
        assert (await server._bid_chat_summary(thread, job, CUST))["driver_name"] == "Mohamed H."
        assert (await server._bid_chat_summary(thread, job, ADMIN))["driver_name"] == "Mohamed Dridi Houri"
    run(t)


def test_profile_short_before_booking_full_after_paid_booking():
    async def t(db):
        assert (await server.public_profile("d1", requester=CUST))["name"] == "Mohamed H."
        assert (await server.public_profile("d1", requester=ADMIN))["name"] == "Mohamed Dridi Houri"
        assert (await server.public_profile("d1", requester=D1))["name"] == "Mohamed Dridi Houri"
        await db.bookings.insert_one({"id": "b1", "job_id": "j1", "customer_id": "c1", "driver_id": "d1", "payment_status": "pending"})
        assert (await server.public_profile("d1", requester=CUST))["name"] == "Mohamed H."
        await db.bookings.update_one({"id": "b1"}, {"$set": {"payment_status": "paid"}})
        assert (await server.public_profile("d1", requester=CUST))["name"] == "Mohamed Dridi Houri"
        await server.submit_bid("j1", server.BidCreate(amount=99), user=D1)
        assert (await server.list_bids("j1", user=CUST))[0]["driver_name"] == "Mohamed Dridi Houri"
    run(t)
