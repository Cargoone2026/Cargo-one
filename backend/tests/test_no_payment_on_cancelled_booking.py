"""No booking-fee payment on cancelled bookings. Isolated throwaway database; Stripe is mocked and never called for real."""
import asyncio
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_no_pay_cancelled_test"
CUST = {"id": "c1", "role": "customer", "name": "Cara Cust", "email": "c1@example.com"}
MSG = "This booking was cancelled, so there is nothing to pay. You can rebook the job from your booking."


CALLS = []


class StripeReached(Exception):
    pass


class FakeCheckout:
    def __init__(self, *a, **k):
        pass

    async def create_checkout_session(self, req):
        CALLS.append("checkout")
        raise StripeReached()


async def fake_stripe(*a, **k):
    CALLS.append(a[0] if a else "stripe")
    raise StripeReached()


class FakeRequest:
    headers = {}
    base_url = "https://example.com/"
    url = "https://example.com/api/bookings/b1/deposit"


def run(booking, job, monkeypatch):
    monkeypatch.setattr(server, "StripeCheckout", FakeCheckout)
    monkeypatch.setattr(server, "_stripe_post", fake_stripe)
    monkeypatch.setattr(server, "_stripe_get", fake_stripe)
    monkeypatch.setattr(server, "_stripe_webhook_url", lambda r: "https://example.com/api/webhook/stripe")

    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_no_pay_cancelled_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db
        server.db = db
        try:
            await db.jobs.insert_one(dict({"id": "j1", "status": "accepted", "deleted_at": None}, **job))
            await db.bookings.insert_one(dict({"id": "b1", "job_id": "j1", "customer_id": "c1", "status": "accepted",
                                               "payment_status": "pending", "deposit_amount": 12.5}, **booking))
            out = []
            for call in (lambda: server.create_deposit_session("b1", {"origin_url": "https://example.com"}, FakeRequest(), user=CUST),
                         lambda: server.create_deposit_intent("b1", user=CUST)):
                CALLS.clear()
                try:
                    await call()
                    out.append("ok")
                except (StripeReached, HTTPException) as e:
                    out.append("stripe" if CALLS else (e.status_code, e.detail))
            return out
        finally:
            server.db = old
            await client.drop_database(TEST_DB)
    return asyncio.new_event_loop().run_until_complete(go())


@pytest.mark.parametrize("booking,job", [
    ({"cancelled_at": "2026-12-24T10:00:00"}, {}),
    ({"status": "cancelled"}, {}),
    ({"status": "cancelled_by_driver"}, {}),
    ({}, {"status": "cancelled"}),
    ({}, {"cancelled_at": "2026-12-24T10:00:00"}),
    ({}, {"deleted_at": "2026-12-24T10:00:00"}),
])
def test_cancelled_refused(booking, job, monkeypatch):
    assert run(booking, job, monkeypatch) == [(400, MSG), (400, MSG)]


def test_normal_pending_reaches_stripe(monkeypatch):
    assert run({}, {}, monkeypatch) == ["stripe", "stripe"]


def test_already_paid_unchanged(monkeypatch):
    assert run({"payment_status": "paid", "cancelled_at": "2026-12-24T10:00:00"}, {}, monkeypatch) == [(400, "Already paid"), (400, "Already paid")]
