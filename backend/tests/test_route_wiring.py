"""Routes through the real HTTP app: accept bid works end to end, and every touched route maps to its own function."""
import os

import httpx
import pytest
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from tests.notices_fixtures import notice_env_impl  # noqa: E402

CUST = {"id": "c1", "role": "customer", "name": "Cara Customer", "email": "cara@mailbox.co.uk", "status": "active", "deleted_at": None}


@pytest.fixture
def notice_env(monkeypatch):
    yield from notice_env_impl(monkeypatch)


def drv(i):
    return {"id": f"d{i}", "role": "driver", "name": f"Dan Driver{i}", "email": f"dan{i}@mailbox.co.uk", "status": "active", "deleted_at": None}


def bid(i, driver):
    return {"id": f"b{i}", "job_id": "j1", "driver_id": driver, "driver_name": f"Dan Driver{i}", "driver_rating": 4.5,
            "amount": 100.0 + i, "status": "pending", "created_at": f"2026-12-2{i}T10:00:00+00:00"}


def test_http_accept_bid_returns_ok_and_notifies_others(notice_env):
    env = notice_env

    async def go():
        await env.db.users.insert_many([dict(CUST), drv(1), drv(2), drv(3)])
        await env.db.jobs.insert_one({"id": "j1", "customer_id": "c1", "title": "Sofa", "status": "posted",
                                      "assigned_driver_id": None, "deleted_at": None, "pickup_town": "London", "dropoff_town": "Brighton"})
        await env.db.bids.insert_many([bid(1, "d1"), bid(2, "d2"), bid(3, "d3")])
        token = server.create_token("c1", "customer")
        transport = httpx.ASGITransport(app=server.app)
        async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
            r = await client.post("/api/bids/b1/accept", headers={"Authorization": f"Bearer {token}"})
        await env.drain()
        job = await env.db.jobs.find_one({"id": "j1"}, {"_id": 0})
        return r, job
    r, job = env.run(go())
    assert r.status_code == 200 and r.json() == {"ok": True}
    assert job["status"] == "accepted" and job["assigned_driver_id"] == "d1"
    closed = [p for p in env.pushes if p["data"].get("type") == "bid_closed"]
    assert sorted(p["user_id"] for p in closed) == ["d2", "d3"]
    assert all(p["title"] == "Job booked with another driver" for p in closed)
    assert [p["title"] for p in env.pushes if p["user_id"] == "d1"] == ["Bid accepted!"]


EXPECTED = {
    ("POST", "/api/bids/{bid_id}/accept"): "accept_bid",
    ("POST", "/api/bids/{bid_id}/withdraw"): "driver_withdraw_bid",
    ("POST", "/api/admin/bids/{bid_id}/remove"): "admin_remove_bid",
    ("POST", "/api/customer/jobs/{job_id}/cancel"): "customer_cancel_job",
    ("DELETE", "/api/admin/jobs/{job_id}"): "admin_soft_delete_job",
    ("POST", "/api/jobs"): "create_job",
    ("GET", "/api/job-alerts/unsubscribe"): "job_alerts_unsubscribe_page",
    ("POST", "/api/job-alerts/unsubscribe"): "job_alerts_unsubscribe",
    ("GET", "/api/admin/job-alerts"): "admin_job_alerts",
    ("GET", "/api/admin/docs-reminders/summary"): "admin_docs_reminders_summary",
    ("GET", "/api/announcements/unsubscribe"): "announcements_unsubscribe_get",
    ("POST", "/api/bookings/{booking_id}/deposit"): "create_deposit_session",
    ("GET", "/api/jobs/{job_id}/my-bid"): "driver_my_live_bid",
}


def test_route_map_points_to_own_functions():
    found = {}
    for r in server.app.routes:
        for m in getattr(r, "methods", None) or []:
            found.setdefault((m, getattr(r, "path", "")), []).append(getattr(r.endpoint, "__name__", ""))
    for key, name in EXPECTED.items():
        assert found.get(key) == [name], (key, found.get(key))
    helpers = {"_live_bid_driver_ids", "_start_driver_notices", "_send_job_alerts", "_job_alert_page",
               "_customer_cancel_reason_fields", "_booking_is_cancelled"}
    assert not [k for k, v in found.items() if helpers & set(v)]
