"""Admin stats: Revenue and Paid Bookings leave out refunds. Isolated throwaway database, read-only endpoint."""
import asyncio
import os

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_admin_stats_refunds_test"
ADMIN = {"id": "a1", "role": "admin", "name": "Ada Admin", "email": "a1@example.com"}


def run(bookings, users=()):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_admin_stats_refunds_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db
        server.db = db
        try:
            if users:
                await db.users.insert_many([dict(u) for u in users])
            docs = [dict({"customer_id": "c1", "driver_id": "d1", "deleted_at": None, "payment_status": "paid"}, **b) for b in bookings]
            if docs:
                await db.bookings.insert_many(docs)
            return (await server.admin_stats(include_test=False, user=ADMIN),
                    await server.admin_stats(include_test=True, user=ADMIN))
        finally:
            server.db = old
            await client.drop_database(TEST_DB)
    return asyncio.new_event_loop().run_until_complete(go())


def test_paid_not_refunded_counted():
    s, _ = run([{"id": "b1", "deposit_amount": 12.5}])
    assert (s["paid_bookings"], s["revenue_gbp"], s["refunded_gbp"], s["refunded_bookings"]) == (1, 12.5, 0, 0)


def test_fully_refunded_not_counted():
    s, _ = run([{"id": "b1", "deposit_amount": 15.25, "refund_status": "succeeded", "refund_amount": 15.25},
                {"id": "b2", "deposit_amount": 12.5, "refund_status": "refunded"}])
    assert (s["paid_bookings"], s["revenue_gbp"], s["refunded_gbp"], s["refunded_bookings"]) == (0, 0, 27.75, 2)


def test_partly_refunded_counted_with_kept_part():
    s, _ = run([{"id": "b1", "deposit_amount": 20.0, "refund_status": "succeeded", "refund_amount": 15.0}])
    assert (s["paid_bookings"], s["revenue_gbp"], s["refunded_gbp"], s["refunded_bookings"]) == (1, 5.0, 15.0, 0)


def test_pending_refund_counted_in_full():
    s, _ = run([{"id": "b1", "deposit_amount": 20.0, "refund_status": "pending", "refund_amount": 20.0},
                {"id": "b2", "deposit_amount": 10.0, "refund_status": "in_progress"}])
    assert (s["paid_bookings"], s["revenue_gbp"], s["refunded_gbp"], s["refunded_bookings"]) == (2, 30.0, 0, 0)


def test_deleted_booking_not_counted():
    s, _ = run([{"id": "b1", "deposit_amount": 20.0, "deleted_at": "2026-12-01T00:00:00"},
                {"id": "b2", "deposit_amount": 7.333}])
    assert (s["paid_bookings"], s["revenue_gbp"]) == (1, 7.33)


def test_include_test_still_works():
    users = [{"id": "t1", "role": "customer", "email": "t1@example.com", "is_test": True, "deleted_at": None}]
    s, s_all = run([{"id": "b1", "customer_id": "t1", "deposit_amount": 10.0, "refund_status": "succeeded", "refund_amount": 4.0},
                    {"id": "b2", "deposit_amount": 6.0}], users)
    assert (s["paid_bookings"], s["revenue_gbp"], s["refunded_gbp"]) == (1, 6.0, 0)
    assert (s_all["paid_bookings"], s_all["revenue_gbp"], s_all["refunded_gbp"]) == (2, 12.0, 4.0)
    assert s_all["include_test"] is True and s_all["test_accounts"] >= 1
