"""'Your offer is closed' notices. Throwaway DB; pushes and emails mocked."""
import os

import pytest

from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import driver_notices as dn  # noqa: E402
from tests.notices_fixtures import notice_env_impl  # noqa: E402


@pytest.fixture
def notice_env(monkeypatch):
    yield from notice_env_impl(monkeypatch)

CUST = {"id": "c1", "role": "customer", "name": "Cara Customer", "email": "cara@mailbox.co.uk"}
ADMIN = {"id": "a1", "role": "admin", "name": "Ada Admin"}


def drv(i, **kw):
    d = {"id": f"d{i}", "role": "driver", "name": f"Danny Driverson{i}", "email": f"dan{i}@mailbox.co.uk",
         "status": "active", "deleted_at": None}
    d.update(kw)
    return d


def bid(i, driver, **kw):
    b = {"id": f"b{i}", "job_id": "j1", "driver_id": driver, "driver_name": f"Danny Driverson{driver[1:]}",
         "driver_rating": 4.5, "amount": 100.0 + i, "status": "pending", "created_at": f"2026-12-2{i}T10:00:00+00:00"}
    b.update(kw)
    return b


def seed(env, bids, drivers, job=None):
    async def go():
        await env.db.users.insert_many([dict(CUST)] + [dict(d) for d in drivers])
        await env.db.jobs.insert_one(dict({"id": "j1", "customer_id": "c1", "title": "Sofa to Cara's flat", "status": "posted",
                                           "assigned_driver_id": None, "deleted_at": None, "pickup_town": "London",
                                           "dropoff_town": "Brighton", "pickup_address": "1 Secret Street SW1A 1AA"}, **(job or {})))
        if bids:
            await env.db.bids.insert_many([dict(b) for b in bids])
    env.run(go())


def call(env, coro):
    async def go():
        try:
            out = await coro
        except HTTPException as e:
            out = ("err", e.status_code, e.detail)
        await env.drain()
        return out
    return env.run(go())


def closed(env):
    return [p for p in env.pushes if p["data"].get("type") == "bid_closed"]


def test_accept_bid_notifies_other_live_bidders_once(notice_env):
    env = notice_env
    seed(env, [bid(1, "d1"), bid(2, "d2"), bid(3, "d3")], [drv(1), drv(2), drv(3)])
    assert call(env, server.accept_bid("b1", user=CUST)) == {"ok": True}
    c = closed(env)
    assert sorted(p["user_id"] for p in c) == ["d2", "d3"]
    assert all(p["title"] == "Job booked with another driver" and p["data"] == {"type": "bid_closed", "job_id": "j1"} for p in c)
    assert c[0]["body"] == "London → Brighton: the customer chose another offer. New jobs are posted every day, keep notifications on."
    d1 = [p for p in env.pushes if p["user_id"] == "d1"]
    assert len(d1) == 1 and d1[0]["title"] == "Bid accepted!"
    notes = env.run(env.db.notifications.find({"user_id": "d2"}, {"_id": 0}).to_list(10))
    assert len(notes) == 1 and notes[0]["title"] == "Job booked with another driver"
    env.run(dn.send(env.db, job_id="j1", kind="booked_other", driver_ids=["d2", "d3"], push=server.push_notification,
                    test_query=server._TEST_USER_QUERY))
    env.run(env.drain())
    assert len(closed(env)) == 2


def test_withdrawn_replaced_removed_and_test_drivers_get_nothing(notice_env):
    env = notice_env
    bids = [bid(1, "d1"), bid(2, "d2", status="withdrawn", withdrawn_reason="driver_withdrew"),
            bid(3, "d3", replaced_at="2026-12-23T10:00:00+00:00"), bid(4, "d4", status="removed_by_admin", removed_at="2026-12-23"),
            bid(5, "d5"), bid(6, "d6"), bid(7, "d7")]
    drivers = [drv(1), drv(2), drv(3), drv(4), drv(5, is_test=True), drv(6, email="d6@example.com"), drv(7)]
    seed(env, bids, drivers)
    call(env, server.accept_bid("b1", user=CUST))
    assert sorted(p["user_id"] for p in closed(env)) == ["d7"]


def test_customer_cancel_notifies_live_bidders_once(notice_env):
    env = notice_env
    seed(env, [bid(1, "d1"), bid(2, "d2", status="withdrawn", withdrawn_reason="driver_withdrew")], [drv(1), drv(2)])
    out = call(env, server.customer_cancel_job("j1", {}, user=CUST))
    assert out == {"ok": True, "job_id": "j1", "refund": None}
    c = closed(env)
    assert [p["user_id"] for p in c] == ["d1"] and c[0]["title"] == "Job cancelled by the customer"
    assert c[0]["body"] == "London → Brighton is no longer needed. Thanks for your offer."
    again = call(env, server.customer_cancel_job("j1", {}, user=CUST))
    assert again == {"ok": True, "already_cancelled": True, "job_id": "j1"} and len(closed(env)) == 1


def test_admin_delete_notifies_live_bidders_once(notice_env):
    env = notice_env
    seed(env, [bid(1, "d1"), bid(2, "d2")], [drv(1), drv(2)])
    out = call(env, server.admin_soft_delete_job("j1", user=ADMIN))
    assert out["ok"] is True and out["job_id"] == "j1"
    c = closed(env)
    assert sorted(p["user_id"] for p in c) == ["d1", "d2"] and c[0]["title"] == "Job no longer available"
    assert c[0]["body"] == "London → Brighton has been removed. Thanks for your offer."
    again = call(env, server.admin_soft_delete_job("j1", user=ADMIN))
    assert again["ok"] is True and len(closed(env)) == 2


def test_admin_bid_remove_uses_reason_label_never_note(notice_env):
    env = notice_env
    seed(env, [bid(1, "d1"), bid(2, "d2")], [drv(1), drv(2)])
    payload = server.AdminBidRemoveIn(reason="Vehicle not suitable for this load", note="Secret admin note about Danny")
    out = call(env, server.admin_remove_bid("b1", payload, admin=ADMIN))
    assert out["display_status"] == "removed_by_admin"
    c = closed(env)
    assert [p["user_id"] for p in c] == ["d1"] and c[0]["title"] == "Your offer was removed"
    assert c[0]["body"] == "Your offer on London → Brighton was removed: Vehicle not suitable for this load."
    assert "Secret" not in c[0]["body"]


def test_failing_push_or_notices_do_not_change_responses(notice_env, monkeypatch):
    env = notice_env
    seed(env, [bid(1, "d1"), bid(2, "d2"), bid(3, "d3")], [drv(1), drv(2), drv(3)])
    real = server.push_notification

    async def flaky(user_id, title, body, data=None):
        if (data or {}).get("type") == "bid_closed":
            raise RuntimeError("push down")
        return await real(user_id, title, body, data)

    monkeypatch.setattr(server, "push_notification", flaky)
    assert call(env, server.accept_bid("b1", user=CUST)) == {"ok": True}

    async def boom(*a, **k):
        raise RuntimeError("notices down")

    monkeypatch.setattr(dn, "live_bid_driver_ids", boom)
    monkeypatch.setattr(dn, "send", boom)
    env.run(env.db.jobs.insert_one({"id": "j2", "customer_id": "c1", "title": "x", "status": "posted",
                                    "assigned_driver_id": None, "deleted_at": None}))
    assert call(env, server.customer_cancel_job("j2", {}, user=CUST)) == {"ok": True, "job_id": "j2", "refund": None}
    env.run(env.db.jobs.insert_one({"id": "j3", "customer_id": "c1", "title": "x", "status": "posted",
                                    "assigned_driver_id": None, "deleted_at": None}))
    assert call(env, server.admin_soft_delete_job("j3", user=ADMIN))["ok"] is True


def test_no_price_customer_address_or_other_driver_in_text(notice_env):
    env = notice_env
    seed(env, [bid(1, "d1"), bid(2, "d2"), bid(3, "d3")], [drv(1), drv(2), drv(3)])
    call(env, server.accept_bid("b1", user=CUST))
    payload = server.AdminBidRemoveIn(reason="Other", note="Called Cara Customer")
    env.run(env.db.jobs.update_one({"id": "j1"}, {"$set": {"status": "posted", "assigned_driver_id": None}}))
    env.run(env.db.bids.update_one({"id": "b2"}, {"$set": {"status": "pending"}}))
    call(env, server.admin_remove_bid("b2", payload, admin=ADMIN))
    for kind in ("booked_other", "job_cancelled", "job_removed", "bid_removed"):
        closed_text = dn.text_for(kind, {"pickup_town": "London", "dropoff_town": "Brighton"}, "Other")
        assert "£" not in " ".join(closed_text)
    for p in closed(env):
        blob = (p["title"] + " " + p["body"]).lower()
        for bad in ["£", "cara", "secret street", "sw1a", "danny", "driverson", "100", "101", "called"]:
            assert bad not in blob, (bad, blob)
