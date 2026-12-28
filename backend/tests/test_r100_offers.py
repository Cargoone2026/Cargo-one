"""Offers easier to accept: live_offers count, fee breakdown on bids, offer email.
Runs in-process against an isolated throwaway database; push and email are replaced by recorders."""
import asyncio
import os

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import email as email_svc  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r100_offers_test"
SENT = {"push": [], "email": []}

CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}
D1 = {"id": "d1", "role": "driver", "name": "Dan", "email": "d1@example.com", "status": "active", "rating": 5.0}
D2 = {"id": "d2", "role": "driver", "name": "Eve", "email": "d2@example.com", "status": "active", "rating": 4.8}
D3 = {"id": "d3", "role": "driver", "name": "Fay", "email": "d3@example.com", "status": "active", "rating": 4.5}
ADMIN = {"id": "a1", "role": "admin", "name": "Admin", "email": "a1@example.com", "status": "active"}


async def _push(*a, **k):
    SENT["push"].append(a)


async def _email(*a, **k):
    SENT["email"].append(k)
    return {"status": "skipped"}


def _job(jid, **kw):
    j = {"id": jid, "title": "Sofa", "customer_id": "c1", "pricing_type": "bidding", "status": "posted",
         "pickup_town": "Leeds", "dropoff_town": "York", "deleted_at": None, "created_at": "2026-01-01T00:00:00+00:00"}
    j.update(kw)
    return j


def run(fn):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r100_offers_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old_db, old_push, old_email = server.db, server.push_notification, email_svc.send_new_bid_email
        server.db, server.push_notification, email_svc.send_new_bid_email = db, _push, _email
        try:
            await db.users.insert_many([dict(u) for u in (CUST, D1, D2, D3, ADMIN)])
            await db.jobs.insert_many([_job("j1"), _job("j2", pricing_type="fixed", fixed_price=80)])
            await fn(db)
        finally:
            server.db, server.push_notification, email_svc.send_new_bid_email = old_db, old_push, old_email
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


async def bid(amount, driver=D1, job="j1"):
    return await server.submit_bid(job, server.BidCreate(amount=amount), user=driver)


def _offers(jobs):
    return {j["id"]: j["live_offers"] for j in jobs}


def test_live_offers_counts_only_live_bids():
    async def t(db):
        await bid(100)
        await bid(90)  # replaces the first one
        b2 = await bid(120, D2)
        b3 = await bid(130, D3)
        assert _offers(await server.my_jobs(user=CUST)) == {"j1": 3, "j2": 0}
        await server.driver_withdraw_bid(b2["id"], user=D2)
        await server.admin_remove_bid(b3["id"], server.AdminBidRemoveIn(reason="Duplicate bid"), admin=ADMIN)
        assert _offers(await server.my_jobs(user=CUST)) == {"j1": 1, "j2": 0}
        await db.bids.insert_one({"id": "x", "job_id": "j2", "driver_id": "d2", "driver_name": "Eve", "amount": 80, "status": "pending"})
        assert _offers(await server.my_jobs(user=CUST))["j2"] == 0
        live = await db.bids.find_one({"job_id": "j1", "status": "pending"})
        await server.accept_bid(live["id"], user=CUST)
        assert _offers(await server.my_jobs(user=CUST))["j1"] == 0
        assert "live_offers" not in (await db.jobs.find_one({"id": "j1"}))
    run(t)


def test_bids_show_fee_to_customer_not_driver():
    async def t(db):
        await bid(100)
        await bid(257.5, D2)
        for who in (CUST, ADMIN):
            for b in await server.list_bids("j1", user=who):
                fee = await server.calculate_booking_fee_detail(float(b["amount"]))
                assert b["booking_fee"] == fee["amount"]
                assert b["customer_total"] == round(float(b["amount"]) + fee["amount"], 2)
        for b in await server.list_bids("j1", user=D1):
            assert "booking_fee" not in b and "customer_total" not in b
        assert all("booking_fee" not in b for b in await db.bids.find({}).to_list(10))
    run(t)


def test_offer_fee_matches_booking():
    async def t(db):
        b = await bid(187)
        shown = (await server.list_bids("j1", user=CUST))[0]
        await server.accept_bid(b["id"], user=CUST)
        booking = await server.create_booking({"job_id": "j1"}, user=CUST)
        assert booking["booking_fee"] == shown["booking_fee"]
        assert booking["customer_total"] == shown["customer_total"]
        sent = [e for e in SENT["email"] if e.get("bid", {}).get("id") == b["id"]][-1]
        assert sent["booking_fee"] == shown["booking_fee"]
    run(t)


def _render(**kw):
    base = dict(customer_name="Cust", driver_name="Dan", job_title="Sofa", amount=100.0, eta_hours=None,
                driver_rating=4.7, verified_driver=False, review_url="https://example.com/customer/job/j1")
    base.update(kw)
    return email_svc.render_new_bid(**base)


def test_render_new_bid_price_fee_total_and_rating():
    subject, html, text = _render(booking_fee=12.5, review_count=0)
    assert subject == "New offer: £112.50 total from Dan — Cargo One"
    for s in ("£100.00", "£12.50", "£112.50", "New driver", "View this offer"):
        assert s in html and s in text
    assert "★" not in html and "★" not in text
    assert 'style="width:100%;max-width:600px;' in html
    _, html, text = _render(booking_fee=12.5, review_count=1)
    assert "★ 4.7 (1 review)" in html and "★ 4.7 (1 review)" in text
    _, html, text = _render(booking_fee=12.5, review_count=3)
    assert "★ 4.7 (3 reviews)" in html and "New driver" not in html
    _, html, text = _render()
    assert "Total" not in text and "Booking fee (paid" not in html
