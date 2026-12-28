"""Job alerts for approved drivers. Isolated throwaway database; pushes and emails are mocked (no network)."""
import asyncio
import os
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace

import pytest
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import email as email_mod  # noqa: E402
from services import job_alerts as ja  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_job_alerts_test"
BANNED = ["instant", "verified", "vetted", "trusted", "fully insured", "cheapest", "guaranteed", " ltd", "£"]
CUSTOMER = {"id": "c1", "role": "customer", "name": "Cara Customer", "email": "cara@mailbox.co.uk",
            "phone": "07999111222", "status": "active", "deleted_at": None}


def driver(i, **kw):
    d = {"id": f"d{i}", "role": "driver", "name": f"Dan Driver{i}", "email": f"dan{i}@mailbox.co.uk", "status": "active",
         "documents_verified": True, "deleted_at": None, "admin_vehicle_tags": [], "live_lat": 51.5, "live_lng": -0.12}
    d.update(kw)
    return d


def job(**kw):
    j = {"id": "j1", "customer_id": "c1", "customer_name": "Cara Customer", "title": "Two seater sofa to new flat",
         "status": "posted", "service_timing": "scheduled", "pricing_type": "bidding", "deleted_at": None,
         "pickup_town": "London", "dropoff_town": "Brighton", "pickup_lat": 51.5, "pickup_lng": -0.12,
         "dropoff_lat": 50.82, "dropoff_lng": -0.14, "pickup_address": "1 Secret Street, London SW1A 1AA",
         "collection_date": "2026-12-28", "recommended_vehicle": "Small van", "fixed_price": 120.0,
         "suggested_price": 95.0}
    j.update(kw)
    return j


@pytest.fixture
def env(monkeypatch):
    pushes, emails = [], []

    async def fake_push(user_id, title, body, data):
        pushes.append({"user_id": user_id, "title": title, "body": body, "data": data})

    async def fake_send(db, **kw):
        emails.append(kw)
        return {"status": "sent"}

    monkeypatch.setattr(server, "_deliver_expo_push", fake_push)
    monkeypatch.setattr(email_mod, "_send_and_log", fake_send)
    monkeypatch.delenv("JOB_ALERTS_ENABLED", raising=False)
    monkeypatch.setattr(ja, "_indexed", False)
    sleeps = []

    async def fake_sleep(sec):
        sleeps.append(sec)

    monkeypatch.setattr(ja.asyncio, "sleep", fake_sleep)
    loop = asyncio.new_event_loop()
    client = AsyncIOMotorClient(os.environ["MONGO_URL"], io_loop=loop)
    assert TEST_DB.endswith("_job_alerts_test")
    db = client[TEST_DB]
    old = server.db
    server.db = db

    def run(coro):
        return loop.run_until_complete(coro)

    async def drain():
        for _ in range(5):
            loop_now = asyncio.get_running_loop()
            tasks = [t for t in list(server._bg_tasks) if not t.done() and t.get_loop() is loop_now]
            if not tasks:
                break
            await asyncio.gather(*tasks, return_exceptions=True)

    run(client.drop_database(TEST_DB))
    yield SimpleNamespace(db=db, run=run, drain=drain, pushes=pushes, emails=emails, sleeps=sleeps)
    run(drain())
    server.db = old
    run(client.drop_database(TEST_DB))
    loop.close()


def seed(env, jobs, drivers, customer=CUSTOMER):
    async def go():
        await env.db.users.insert_many([dict(customer)] + [dict(d) for d in drivers])
        if jobs:
            await env.db.jobs.insert_many([dict(j) for j in jobs])
    env.run(go())


def alert(env, job_id="j1"):
    async def go():
        await server._send_job_alerts(job_id)
        await env.drain()
    env.run(go())


def alerted(env):
    return sorted({p["user_id"] for p in env.pushes if p["data"].get("type") == "new_job"})


def test_bid_job_alerts_suitable_driver(env):
    seed(env, [job()], [driver(1)])
    alert(env)
    assert len(env.pushes) == 1 and env.pushes[0]["data"] == {"type": "new_job", "job_id": "j1"}
    assert env.pushes[0]["title"] == "New Bid Job: London → Brighton"
    assert env.pushes[0]["body"] == "Two seater sofa to new flat · Collect 28 Dec · 0 mi from you"
    assert len(env.emails) == 1 and env.emails[0]["template"] == "job_alert"
    assert env.emails[0]["subject"] == "New Bid Job: London → Brighton"
    rows = env.run(env.db.job_alert_log.find({}, {"_id": 0}).to_list(10))
    assert len(rows) == 1 and rows[0]["driver_id"] == "d1" and rows[0]["channels"] == ["push", "email"]
    notes = env.run(env.db.notifications.find({"user_id": "d1"}, {"_id": 0}).to_list(10))
    assert len(notes) == 1 and notes[0]["data"]["type"] == "new_job"


def test_fixed_price_job_alerts(env):
    seed(env, [job(pricing_type="fixed")], [driver(1)])
    alert(env)
    assert alerted(env) == ["d1"] and env.pushes[0]["title"] == "New Fixed Price Job: London → Brighton"
    assert len(env.emails) == 1 and env.emails[0]["subject"] == "New Fixed Price Job: London → Brighton"


def test_asap_job_no_job_alerts_and_asap_offers_unchanged(env, monkeypatch):
    now = datetime.now(timezone.utc).isoformat()
    asap = job(service_timing="asap", pricing_type="fixed", dispatch_ready_at=now, created_at=now)
    seed(env, [asap], [driver(1, live_online=True, live_updated_at=now, capabilities=["transport"],
                              service_types=["transport"])])
    alert(env)
    assert env.pushes == [] and env.emails == []
    assert env.run(env.db.job_alert_log.count_documents({})) == 0
    monkeypatch.setattr(server, "_driver_is_capable", lambda d, j: True)
    sent = env.run(server._send_asap_offer_alerts(asap))
    assert sent == 1 and env.pushes[0]["data"] == {"type": "asap_offer", "job_id": "j1"}


def test_unapproved_suspended_test_blocked_get_nothing(env):
    drivers = [driver(1, documents_verified=False), driver(2, status="suspended"), driver(3, is_test=True),
               driver(4, email="d4@example.com"), driver(5), driver(6, deleted_at="2026-12-01"), driver(7)]
    seed(env, [job(blocked_driver_ids=["d5"])], drivers)
    alert(env)
    assert alerted(env) == ["d7"]


def test_test_customer_jobs_skipped(env):
    seed(env, [job()], [driver(1)], customer={**CUSTOMER, "is_test": True})
    alert(env)
    assert env.pushes == []


def test_awaiting_manual_quote_and_deleted_jobs_skipped(env):
    seed(env, [job(status="awaiting_manual_quote"), job(id="j2", deleted_at="2026-12-01", hidden=True)], [driver(1)])
    alert(env, "j1")
    alert(env, "j2")
    assert env.pushes == []


def test_specialist_job_needs_matching_tag(env):
    spec = {"vehicle_label": "Car transporter", "required_tags": ["car_transporter"]}
    seed(env, [job(specialist=spec)], [driver(1, admin_vehicle_tags=["lwb_van"]), driver(2, admin_vehicle_tags=["car_transporter"]),
                                     driver(3, admin_vehicle_tags=[])])
    alert(env)
    assert alerted(env) == ["d2"]


def test_vehicle_warning_skips_but_no_tags_alerts(env):
    seed(env, [job(vehicle_required="luton_van")], [driver(1, admin_vehicle_tags=["small_van"]), driver(2, admin_vehicle_tags=[]),
                                                  driver(3, admin_vehicle_tags=["luton_van"])])
    alert(env)
    assert alerted(env) == ["d2", "d3"]


def test_rerun_sends_nothing_twice(env):
    seed(env, [job()], [driver(1)])
    alert(env)
    alert(env)
    assert len(env.pushes) == 1 and len(env.emails) == 1
    assert env.run(env.db.job_alert_log.count_documents({})) == 1


def test_email_cap_fourth_job_push_only(env):
    seed(env, [job(id=f"j{i}") for i in range(1, 5)], [driver(1)])
    for i in range(1, 5):
        alert(env, f"j{i}")
    assert len(env.pushes) == 4 and len(env.emails) == 3
    last = env.run(env.db.job_alert_log.find_one({"job_id": "j4"}, {"_id": 0}))
    assert last["channels"] == ["push"]


def test_email_cap_resets_next_uk_day(env):
    seed(env, [job(id="j9")], [driver(1)])
    old = (datetime.now(timezone.utc) - timedelta(days=2)).isoformat()
    env.run(env.db.job_alert_log.insert_many([{"id": f"x{i}", "job_id": f"old{i}", "driver_id": "d1",
                                               "channels": ["push", "email"], "created_at": old} for i in range(3)]))
    alert(env, "j9")
    assert len(env.emails) == 1


def test_opt_out_token_stops_email_not_push(env):
    seed(env, [job(id="j1"), job(id="j2")], [driver(1)])
    alert(env, "j1")
    token = env.run(env.db.users.find_one({"id": "d1"}))["job_alert_unsub_token"]
    assert token and token in env.emails[0]["html"] and token in env.emails[0]["text"]
    page = env.run(server.job_alerts_unsubscribe_page(token=token))
    assert b"Turn off job alert emails" in page.body
    res = env.run(server.job_alerts_unsubscribe(token=token))
    assert b"Done. You won't get job alert emails any more." in res.body
    assert env.run(env.db.users.find_one({"id": "d1"}))["job_alert_email_opt_out"] is True
    alert(env, "j2")
    assert len(env.pushes) == 2 and len(env.emails) == 1
    bad = env.run(server.job_alerts_unsubscribe(token="not-a-real-token-123456"))
    assert b"isn't valid" in bad.body
    assert b"isn't valid" in env.run(server.job_alerts_unsubscribe_page(token=None)).body
    assert "/api/job-alerts/unsubscribe" in server.CSRF_EXEMPT_PATHS


def test_disabled_switch_sends_nothing(env, monkeypatch):
    monkeypatch.setenv("JOB_ALERTS_ENABLED", "false")
    seed(env, [job()], [driver(1)])
    alert(env)
    assert env.pushes == [] and env.emails == []


def test_alert_error_does_not_affect_create_job(env, monkeypatch):
    async def boom(*a, **k):
        raise RuntimeError("alerts down")

    async def fake_route(*a, **k):
        return 47.0, 90.0, "test"

    async def fake_quote(*a, **k):
        return SimpleNamespace(driver_charge=95.0, pricing_snapshot={}, line_items=[],
                               resolved_vehicle_label="Small van", resolved_vehicle_key="small_van")

    monkeypatch.setattr(ja, "send_for_job", boom)
    monkeypatch.setattr(server, "resolve_route", fake_route)
    import services.pricing as pricing
    monkeypatch.setattr(pricing, "calculate_quote", fake_quote)
    seed(env, [], [driver(1)])
    payload = server.JobCreate(title="Sofa move", category="furniture_delivery", description="One sofa",
                               pickup_address="A", pickup_town="London", pickup_lat=51.5, pickup_lng=-0.12,
                               dropoff_address="B", dropoff_town="Brighton", dropoff_lat=50.82, dropoff_lng=-0.14,
                               collection_date="2026-12-28", delivery_date="2026-12-29", pricing_type="bidding")
    out = env.run(server.create_job(payload, user=CUSTOMER))
    env.run(env.drain())
    assert out["id"] and env.run(env.db.jobs.count_documents({"id": out["id"]})) == 1
    assert env.pushes == []


def test_create_job_starts_alerts(env, monkeypatch):
    async def fake_route(*a, **k):
        return 47.0, 90.0, "test"

    async def fake_quote(*a, **k):
        return SimpleNamespace(driver_charge=95.0, pricing_snapshot={}, line_items=[],
                               resolved_vehicle_label="Small van", resolved_vehicle_key="small_van")

    monkeypatch.setattr(server, "resolve_route", fake_route)
    import services.pricing as pricing
    monkeypatch.setattr(pricing, "calculate_quote", fake_quote)
    seed(env, [], [driver(1)])
    payload = server.JobCreate(title="Sofa move", category="furniture_delivery", description="One sofa",
                               pickup_address="A", pickup_town="London", pickup_lat=51.5, pickup_lng=-0.12,
                               dropoff_address="B", dropoff_town="Brighton", dropoff_lat=50.82, dropoff_lng=-0.14,
                               collection_date="2026-12-28", delivery_date="2026-12-29", pricing_type="fixed",
                               fixed_price=150.0)
    out = env.run(server.create_job(payload, user=CUSTOMER))
    env.run(env.drain())
    assert alerted(env) == ["d1"] and env.pushes[0]["data"]["job_id"] == out["id"]


def test_text_has_no_customer_details_price_or_banned_words(env):
    seed(env, [job()], [driver(1)])
    alert(env)
    p, e = env.pushes[0], env.emails[0]
    for blob in (p["title"], p["body"], e["subject"], e["html"], e["text"]):
        low = blob.lower()
        for bad in ["cara", "07999111222", "cara@mailbox.co.uk", "secret street", "sw1a 1aa", "120", "95.0"]:
            assert bad not in low, (bad, blob[:80])
        for w in BANNED:
            assert w not in low, (w, blob[:80])


def test_admin_summary(env):
    seed(env, [job()], [driver(1, town="Croydon"), driver(2, live_lat=None, live_lng=None)])
    alert(env)
    s = env.run(server.admin_job_alerts(job_id="j1", _={"role": "admin"}))
    assert s["drivers_alerted"] == 2 and s["emails_sent"] == 2
    by = {r["driver_id"]: r for r in s["drivers"]}
    assert by["d1"]["town"] == "Croydon" and by["d1"]["distance_miles"] == 0 and by["d2"]["distance_miles"] is None
    no_dist = [x for x in env.pushes if x["user_id"] == "d2"][0]
    assert "mi from you" not in no_dist["body"]


def test_email_paced_after_each_send(env):
    seed(env, [job()], [driver(1), driver(2)])
    alert(env)
    assert len(env.emails) == 2 and env.sleeps == [0.6, 0.6]


def test_rate_limited_email_retried_once(env, monkeypatch):
    calls = []

    async def limited_then_ok(db, **kw):
        calls.append(kw)
        return {"status": "failed", "error": "429 Too Many Requests"} if len(calls) == 1 else {"status": "sent"}

    monkeypatch.setattr(email_mod, "_send_and_log", limited_then_ok)
    seed(env, [job()], [driver(1)])
    alert(env)
    assert len(calls) == 2 and env.sleeps == [2.0, 0.6] and len(env.pushes) == 1
    assert env.run(env.db.job_alert_log.find_one({"job_id": "j1"}))["channels"] == ["push", "email"]


def test_rate_limited_twice_not_retried_again_and_not_marked(env, monkeypatch):
    calls = []

    async def always_limited(db, **kw):
        calls.append(kw)
        return {"status": "failed", "error": "rate limit"}

    monkeypatch.setattr(email_mod, "_send_and_log", always_limited)
    seed(env, [job()], [driver(1)])
    alert(env)
    assert len(calls) == 2
    assert env.run(env.db.job_alert_log.find_one({"job_id": "j1"}))["channels"] == ["push"]


def test_failed_email_not_marked_and_not_counted_towards_cap(env, monkeypatch):
    calls = []

    async def fail(db, **kw):
        calls.append(kw)
        return {"status": "failed", "error": "provider down"}

    monkeypatch.setattr(email_mod, "_send_and_log", fail)
    seed(env, [job(id=f"j{i}") for i in range(1, 6)], [driver(1)])
    for i in range(1, 5):
        alert(env, f"j{i}")
    assert len(calls) == 4 and len(env.pushes) == 4
    rows = env.run(env.db.job_alert_log.find({}, {"_id": 0}).to_list(10))
    assert all(r["channels"] == ["push"] for r in rows)
    s = env.run(server.admin_job_alerts(job_id="j1", _={"role": "admin"}))
    assert s["drivers_alerted"] == 1 and s["emails_sent"] == 0

    async def ok(db, **kw):
        calls.append(kw)
        return {"status": "sent"}

    monkeypatch.setattr(email_mod, "_send_and_log", ok)
    alert(env, "j5")
    assert len(calls) == 5
    assert env.run(env.db.job_alert_log.find_one({"job_id": "j5"}))["channels"] == ["push", "email"]


def test_skipped_email_not_marked(env, monkeypatch):
    async def skipped(db, **kw):
        return {"status": "skipped", "reason": "test_address"}

    monkeypatch.setattr(email_mod, "_send_and_log", skipped)
    seed(env, [job()], [driver(1)])
    alert(env)
    assert len(env.pushes) == 1
    assert env.run(env.db.job_alert_log.find_one({"job_id": "j1"}))["channels"] == ["push"]
