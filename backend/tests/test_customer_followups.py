"""Customer follow-ups for open Bid Jobs. Throwaway DB; pushes, emails and sleeping mocked; no network."""
import asyncio
import os
import re
from datetime import datetime, timedelta, timezone

import httpx
import pytest
from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import customer_followups as cf  # noqa: E402
from services import email as email_mod  # noqa: E402
from tests.notices_fixtures import make_env  # noqa: E402

POSTED = datetime(2027, 1, 4, 10, 0, tzinfo=timezone.utc)
BANNED = ["instant", "verified", "vetted", "trusted", "fully insured", "cheapest", "cheap", "guaranteed", " ltd",
          "saving", "earn", "hurry", "last chance", "don't miss"]


@pytest.fixture
def fenv(monkeypatch):
    env, close = make_env(monkeypatch, "_customer_followups_test")
    monkeypatch.setattr(cf.asyncio, "sleep", env.fake_sleep)
    monkeypatch.setenv("CUSTOMER_FOLLOWUPS_START_DATE", "2027-01-01")
    monkeypatch.delenv("CUSTOMER_FOLLOWUPS_ENABLED", raising=False)
    yield env
    close()


def at(hours):
    return POSTED + timedelta(hours=hours)


def cust(i=1, **kw):
    c = {"id": f"c{i}", "role": "customer", "name": f"Cara Customer{i}", "email": f"cara{i}@mailbox.co.uk",
         "status": "active", "deleted_at": None}
    c.update(kw)
    return c


def job(i=1, **kw):
    j = {"id": f"j{i}", "customer_id": "c1", "title": "Sofa move", "status": "posted", "service_timing": "scheduled",
         "pricing_type": "bidding", "assigned_driver_id": None, "deleted_at": None, "created_at": POSTED.isoformat(),
         "collection_date": "2027-01-20", "pickup_town": "Leeds", "dropoff_town": "York"}
    j.update(kw)
    return j


def bid(i, job_id="j1", amount=100.0, hours=2, **kw):
    b = {"id": f"b{job_id}{i}", "job_id": job_id, "driver_id": f"d{i}", "driver_name": f"Dan{i} Smith", "amount": amount,
         "status": "pending", "created_at": at(hours).isoformat()}
    b.update(kw)
    return b


def seed(env, users=(), jobs=(), bids=()):
    async def go():
        for coll, rows in (("users", users), ("jobs", jobs), ("bids", bids)):
            if rows:
                await env.db[coll].insert_many([dict(r) for r in rows])
    env.run(go())


async def fee(amount):
    return {"amount": round(amount * 0.12, 2)}


def run(env, now):
    async def go():
        await env.db.app_locks.delete_many({})
        n = await cf.run_once(env.db, push=server.push_notification, test_query=server._TEST_USER_QUERY, fee_detail=fee, now=now)
        await env.drain()
        return n
    return env.run(go())


def titles(env, uid="c1"):
    return [p["title"] for p in env.pushes if p["user_id"] == uid]


def kinds(env):
    return [e["template"] for e in env.emails]


def job_doc(env, jid="j1"):
    return env.run(env.db.jobs.find_one({"id": jid}, {"_id": 0}))


def test_offers_waiting_24h_after_first_offer_once(fenv):
    seed(fenv, [cust()], [job()], [bid(1, hours=2), bid(2, hours=5, amount=80)])
    assert run(fenv, at(25)) == 0
    assert run(fenv, at(26)) == 1
    assert run(fenv, at(26.5)) == 0
    assert titles(fenv) == ["You have offers for your job"]
    assert fenv.pushes[0]["body"] == "Leeds → York: compare your offers and book the one that suits you."
    assert fenv.pushes[0]["data"] == {"job_id": "j1"}
    assert kinds(fenv) == ["followup_offers"] and fenv.emails[0]["subject"] == "Your offers are waiting: Leeds → York"
    j = job_doc(fenv)
    assert j["followup_count"] == 1 and j["followup_offers_at"]
    log = fenv.run(fenv.db.customer_followup_log.find({}, {"_id": 0}).to_list(10))
    assert len(log) == 1 and log[0]["kind"] == "offers" and log[0]["email_status"] == "sent" and log[0]["customer_id"] == "c1"


def test_running_loop_twice_without_lock_reset_sends_once(fenv):
    seed(fenv, [cust()], [job()], [bid(1)])

    async def go():
        a = await cf.run_once(fenv.db, push=server.push_notification, test_query=server._TEST_USER_QUERY, fee_detail=fee, now=at(30))
        b = await cf.run_once(fenv.db, push=server.push_notification, test_query=server._TEST_USER_QUERY, fee_detail=fee, now=at(30.1))
        await fenv.drain()
        return a, b
    assert fenv.run(go()) == (1, 0)
    assert len(fenv.emails) == 1


def test_close_day_before_after_a_12h_and_never_a_third(fenv):
    seed(fenv, [cust()], [job(collection_date="2027-01-08")], [bid(1, hours=2)])
    assert run(fenv, at(26)) == 1                     # A on 5 Jan 12:00
    assert run(fenv, at(47)) == 0                     # 6 Jan 09:00: not the day before yet
    assert run(fenv, at(71)) == 1                     # 7 Jan 09:00 UK, day before, A 45h ago
    j = job_doc(fenv)
    assert j["followup_count"] == 2 and j["followup_close_at"]
    assert titles(fenv) == ["You have offers for your job", "Your collection date is close"]
    assert kinds(fenv) == ["followup_offers", "followup_close"]
    assert fenv.emails[1]["subject"] == "Your collection is tomorrow: book your driver"
    for h in (73, 80, 90):
        run(fenv, at(h))
    assert len(fenv.pushes) == 2 and len(fenv.emails) == 2


def test_close_needs_a_at_least_12h_earlier(fenv):
    seed(fenv, [cust()], [job(collection_date="2027-01-06")], [bid(1, hours=2)])
    assert run(fenv, at(26)) == 1                     # A on 5 Jan 12:00 (day before collection)
    assert run(fenv, at(33)) == 0                     # 5 Jan 19:00: only 7h after A
    assert titles(fenv) == ["You have offers for your job"]


def test_close_skipped_when_job_booked(fenv):
    seed(fenv, [cust()], [job(collection_date="2027-01-08")], [bid(1, hours=2)])
    run(fenv, at(26))
    fenv.run(fenv.db.jobs.update_one({"id": "j1"}, {"$set": {"status": "accepted", "assigned_driver_id": "d1"}}))
    assert run(fenv, at(71)) == 0
    assert len(fenv.pushes) == 1


def test_no_offers_then_offers_then_stop(fenv):
    seed(fenv, [cust()], [job()])
    assert run(fenv, at(47)) == 0
    assert run(fenv, at(48)) == 1
    assert titles(fenv) == ["Tips to get offers for your job"]
    assert fenv.emails[0]["subject"] == "No offers yet? A few tips: Leeds → York"
    assert "£" not in fenv.emails[0]["html"] and "£" not in fenv.emails[0]["text"] and "£" not in fenv.pushes[0]["body"]
    fenv.run(fenv.db.bids.insert_one(bid(1, hours=50)))
    assert run(fenv, at(73)) == 0
    assert run(fenv, at(74)) == 1
    assert titles(fenv) == ["Tips to get offers for your job", "You have offers for your job"]
    fenv.run(fenv.db.bids.update_many({}, {"$set": {"status": "withdrawn", "withdrawn_reason": "driver_withdrew"}}))
    for h in (100, 150, 200):
        run(fenv, at(h))
    assert len(fenv.pushes) == 2 and job_doc(fenv)["followup_count"] == 2


def test_after_a_no_offers_tip_never_sent(fenv):
    seed(fenv, [cust()], [job()], [bid(1, hours=2)])
    run(fenv, at(26))
    fenv.run(fenv.db.bids.update_many({}, {"$set": {"status": "withdrawn", "withdrawn_reason": "driver_withdrew"}}))
    for h in (50, 80, 120):
        run(fenv, at(h))
    assert titles(fenv) == ["You have offers for your job"]


@pytest.mark.parametrize("over", [
    {"status": "accepted", "assigned_driver_id": "d1"}, {"status": "booked"}, {"status": "cancelled"},
    {"cancelled_at": "2027-01-05T10:00:00+00:00"}, {"deleted_at": "2027-01-05T10:00:00+00:00"}, {"hidden": True},
    {"collection_date": "2027-01-04"}, {"service_timing": "asap"}, {"pricing_type": "fixed"},
    {"created_at": "2026-12-31T10:00:00+00:00"}, {"assigned_driver_id": "d1"},
])
def test_excluded_jobs_get_nothing(fenv, over):
    seed(fenv, [cust()], [job(**over)], [bid(1, hours=2)])
    seed(fenv, [], [job(2, **over)])
    for h in (26, 50, 60):
        run(fenv, at(h))
    assert fenv.pushes == [] and fenv.emails == []


def test_unreadable_collection_date_is_open_ended(fenv):
    seed(fenv, [cust()], [job(collection_date="whenever")], [bid(1, hours=2)])
    assert run(fenv, at(26)) == 1


def test_test_customers_get_nothing_opted_out_get_push_only(fenv):
    seed(fenv, [cust(1, followup_opt_out=True), cust(2, email="t@example.com"), cust(3, is_test=True)],
         [job(1), job(2, customer_id="c2"), job(3, customer_id="c3")],
         [bid(1, "j1"), bid(1, "j2"), bid(1, "j3")])
    assert run(fenv, at(26)) == 1
    assert titles(fenv, "c1") == ["You have offers for your job"]
    assert titles(fenv, "c2") == [] and titles(fenv, "c3") == []
    assert fenv.emails == []
    log = fenv.run(fenv.db.customer_followup_log.find_one({}, {"_id": 0}))
    assert log["email_status"] == "skipped"


def test_outside_window_nothing_then_next_window_run_sends(fenv):
    seed(fenv, [cust()], [job()], [bid(1, hours=2)])
    late = datetime(2027, 1, 5, 20, 0, tzinfo=timezone.utc)
    early = datetime(2027, 1, 6, 8, 59, tzinfo=timezone.utc)
    assert run(fenv, late) == 0 and run(fenv, early) == 0
    assert run(fenv, datetime(2027, 1, 6, 9, 0, tzinfo=timezone.utc)) == 1
    summer = datetime(2027, 7, 1, 19, 30, tzinfo=timezone.utc)   # 20:30 BST
    assert cf.in_window(summer) is False and cf.in_window(summer - timedelta(hours=1)) is True


def test_two_loops_at_once_send_each_once(fenv):
    seed(fenv, [cust()], [job(1), job(2)], [bid(1, "j1"), bid(1, "j2")])

    async def go():
        res = await asyncio.gather(*[cf.run_once(fenv.db, push=server.push_notification, test_query=server._TEST_USER_QUERY,
                                                 fee_detail=fee, now=at(30)) for _ in range(2)])
        await fenv.drain()
        return res
    assert sorted(fenv.run(go())) == [0, 2]
    assert sorted(p["data"]["job_id"] for p in fenv.pushes) == ["j1", "j2"] and len(fenv.emails) == 2


def test_claim_is_atomic(fenv):
    seed(fenv, [cust()], [job()])

    async def go():
        j = await fenv.db.jobs.find_one({"id": "j1"}, {"_id": 0})
        return await asyncio.gather(*[cf._claim(fenv.db, j, "offers", at(30)) for _ in range(5)])
    assert sorted(fenv.run(go())) == [False] * 4 + [True]


def test_switch_off_sends_nothing(fenv, monkeypatch):
    monkeypatch.setenv("CUSTOMER_FOLLOWUPS_ENABLED", "false")
    seed(fenv, [cust()], [job(1), job(2)], [bid(1, "j1")])
    for h in (26, 50):
        assert run(fenv, at(h)) == 0
    assert fenv.pushes == [] and fenv.emails == []


def test_start_date_saved_once_when_env_missing(fenv, monkeypatch):
    monkeypatch.delenv("CUSTOMER_FOLLOWUPS_START_DATE")
    assert fenv.run(cf.start_date(fenv.db, at(0))) == "2027-01-04"
    assert fenv.run(cf.start_date(fenv.db, at(240))) == "2027-01-04"


def test_offer_list_max_3_lowest_total_first_same_as_new_offer_email(fenv):
    amounts = [150.0, 90.0, 120.0, 200.0]
    seed(fenv, [cust()], [job()], [bid(i + 1, amount=a, hours=2 + i) for i, a in enumerate(amounts)]
         + [bid(9, amount=10.0, status="withdrawn", withdrawn_reason="driver_withdrew")])
    run(fenv, at(30))
    text = fenv.emails[0]["text"]
    lines = re.findall(r"^- (.+)$", text, re.M)
    expected = []
    for i in (2, 3, 1):
        a = amounts[i - 1]
        f = fenv.run(fee(a))["amount"]
        subj, _h, _t = email_mod.render_new_bid(customer_name="Cara", driver_name=f"Dan{i}", job_title="Sofa move", amount=a,
                                                eta_hours=None, driver_rating=5, verified_driver=False, review_url="x", booking_fee=f)
        total = re.search(r"£([\d.]+) total", subj).group(1)
        expected.append(f"Dan{i} · £{total} total")
    assert lines == expected
    assert "Smith" not in text and "Smith" not in fenv.emails[0]["html"]


def test_followup_totals_use_real_booking_fee_detail(fenv):
    seed(fenv, [cust()], [job()], [bid(1, amount=180.0)])
    detail = fenv.run(server.calculate_booking_fee_detail(180.0))
    rows = fenv.run(cf.offer_rows([bid(1, amount=180.0)], server.calculate_booking_fee_detail))
    assert rows == [{"driver": "Dan1", "total": round(180.0 + detail["amount"], 2)}]


def test_rate_limited_email_retried_once_after_2s_and_paced(fenv, monkeypatch):
    seed(fenv, [cust()], [job()], [bid(1)])
    calls = []

    async def limited(db, **kw):
        calls.append(kw)
        return {"status": "failed", "error": "429 Too Many Requests"} if len(calls) == 1 else {"status": "sent"}
    monkeypatch.setattr(email_mod, "_send_and_log", limited)
    run(fenv, at(30))
    assert len(calls) == 2 and fenv.sleeps == [2.0, 0.6]


def _all_texts():
    out = []
    for kind in cf.KINDS:
        offers = [] if kind == "nooffers" else [{"driver": "Dan", "total": 112.0}]
        s, h, t = email_mod.render_customer_followup(kind=kind, name="Cara C", job_id="j1", title="Sofa move",
                                                     pickup_town="Leeds", dropoff_town="York", offers=offers,
                                                     unsubscribe_url="https://cargoone.co.uk/api/followups/unsubscribe?token=x")
        out.append((kind, s, h, t) + cf.push_text(kind, {"pickup_town": "Leeds", "dropoff_town": "York"}))
    return out


def test_text_wording_rules():
    for kind, subj, html, text, ptitle, pbody in _all_texts():
        blob = " ".join([subj, html, text, ptitle, pbody]).lower()
        for w in BANNED:
            assert w not in blob, (kind, w)
        assert "cargoone team" in text.lower() and "Don't want reminders about your jobs? Turn them off" in text
        assert "https://cargoone.co.uk/customer/job/j1" in text
        if kind == "nooffers":
            assert "£" not in blob and "https://cargoone.co.uk/get-quote" in text and "Edit your job" in html
        else:
            assert "View your offers" in html and "£112.00 total" in text
            assert "Your booking is confirmed when you pay the booking fee." in text
    texts = {k: t for k, _s, _h, t, _a, _b in _all_texts()}
    assert "If your plans have changed" in texts["close"] and "If your plans have changed" not in texts["offers"]


def test_email_has_list_unsubscribe_headers(fenv):
    seed(fenv, [cust()], [job()], [bid(1)])
    run(fenv, at(30))
    e = fenv.emails[0]
    tok = fenv.run(fenv.db.users.find_one({"id": "c1"}))["followup_unsub_token"]
    assert e["headers"] == {"List-Unsubscribe": f"<https://cargoone.co.uk/api/followups/unsubscribe?token={tok}>",
                            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"}
    assert e["template"] == "followup_offers" and e["to"] == "cara1@mailbox.co.uk"


def _http(env, method, url, **kw):
    async def go():
        transport = httpx.ASGITransport(app=server.app)
        async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
            return await client.request(method, url, **kw)
    return env.run(go())


def test_unsubscribe_page_post_and_invalid_token(fenv):
    tok = "t" * 24
    seed(fenv, [cust(followup_unsub_token=tok)])
    r = _http(fenv, "GET", f"/api/followups/unsubscribe?token={tok}")
    assert r.status_code == 200 and "Turn off job reminders" in r.text and 'method="post"' in r.text
    r = _http(fenv, "POST", f"/api/followups/unsubscribe?token={tok}")
    assert r.status_code == 200 and cf.DONE_MSG in r.text
    assert fenv.run(fenv.db.users.find_one({"id": "c1"}))["followup_opt_out"] is True
    for method in ("GET", "POST"):
        for url in ("/api/followups/unsubscribe?token=nope-not-a-real-token", "/api/followups/unsubscribe"):
            r = _http(fenv, method, url)
            assert r.status_code == 200 and "isn't valid" in r.text


def test_admin_summary_counts(fenv):
    seed(fenv, [cust(), {"id": "a1", "role": "admin", "name": "Ad Min", "email": "ad@mailbox.co.uk", "status": "active", "deleted_at": None}],
         [job(1), job(2)], [bid(1, "j1")])
    s = fenv.run(cf.summary(fenv.db, test_query=server._TEST_USER_QUERY, now=at(50)))
    assert s["due_next"] == {"offers": 1, "close": 0, "nooffers": 1, "total": 2} and s["start_date"] == "2027-01-01"
    run(fenv, at(50))
    s = fenv.run(cf.summary(fenv.db, test_query=server._TEST_USER_QUERY, now=at(50)))
    assert s["due_next"]["total"] == 0 and s["sent_by_day"] == [{"date": "2027-01-06", "offers": 1, "close": 0, "nooffers": 1}]
    r = _http(fenv, "GET", "/api/admin/customer-followups/summary", headers={"Authorization": f"Bearer {server.create_token('a1', 'admin')}"})
    assert r.status_code == 200 and set(r.json()) >= {"start_date", "enabled", "sent_by_day", "due_next"}
    r = _http(fenv, "GET", "/api/admin/customer-followups/summary", headers={"Authorization": f"Bearer {server.create_token('c1', 'customer')}"})
    assert r.status_code == 403


ROUTES = {
    ("GET", "/api/followups/unsubscribe"): "customer_followups_unsubscribe_page",
    ("POST", "/api/followups/unsubscribe"): "customer_followups_unsubscribe",
    ("GET", "/api/admin/customer-followups/summary"): "admin_customer_followups_summary",
}


def test_new_routes_wired_to_their_own_functions():
    found = {}
    for r in server.app.routes:
        for m in getattr(r, "methods", None) or ():
            found[(m, getattr(r, "path", ""))] = getattr(r, "name", "")
    for key, name in ROUTES.items():
        assert found.get(key) == name, (key, found.get(key))
    assert "/api/followups/unsubscribe" in server.CSRF_EXEMPT_PATHS
