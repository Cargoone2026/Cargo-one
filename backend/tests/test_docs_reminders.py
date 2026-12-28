"""Missing-documents reminders. Throwaway DB; pushes, emails and sleeping mocked."""
import asyncio
import os

import pytest
import re
from datetime import datetime, timedelta, timezone

from dotenv import load_dotenv

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import docs_reminders as dr  # noqa: E402
from services import email as email_mod  # noqa: E402
from tests.notices_fixtures import reminder_env_impl  # noqa: E402


@pytest.fixture
def reminder_env(monkeypatch):
    yield from reminder_env_impl(monkeypatch)

REQ = server.REQUIRED_DOC_TYPES
SIGNUP = datetime(2026, 12, 30, 10, 0, tzinfo=timezone.utc)
BANNED = ["instant", "verified", "vetted", "trusted", "fully insured", "cheapest", "guaranteed", " ltd", "£", "no fees", "earn"]


def at(days, hour=12, minute=0):
    return (SIGNUP + timedelta(days=days)).replace(hour=hour, minute=minute)


def drv(i, **kw):
    d = {"id": f"d{i}", "role": "driver", "name": f"Dana Driver{i}", "email": f"dana{i}@mailbox.co.uk",
         "status": "pending_review", "deleted_at": None, "created_at": SIGNUP.isoformat()}
    d.update(kw)
    return d


def docs(user_id, types):
    return [{"id": f"{user_id}-{t}", "user_id": user_id, "doc_type": t, "active": True} for t in types]


def seed(env, drivers, documents=()):
    async def go():
        await env.db.users.insert_many([dict(d) for d in drivers])
        if documents:
            await env.db.documents.insert_many([dict(x) for x in documents])
    env.run(go())


def run(env, now):
    async def go():
        n = await dr.run_once(env.db, push=server.push_notification, test_query=server._TEST_USER_QUERY, required=REQ, now=now)
        await env.drain()
        return n
    return env.run(go())


def reminders(env, uid=None):
    return [p for p in env.pushes if p["data"].get("type") == "docs_reminder" and (uid is None or p["user_id"] == uid)]


def test_signed_up_before_start_date_never_reminded(reminder_env):
    env = reminder_env
    seed(env, [drv(1, created_at="2026-12-28T10:00:00+00:00")])
    for day in (2, 7, 14):
        run(env, at(day))
    assert reminders(env) == [] and env.emails == []


def test_reminder_1_then_2_then_nothing_each_once(reminder_env):
    env = reminder_env
    seed(env, [drv(1)], docs("d1", ["driving_licence", "insurance"]))
    assert run(env, at(1)) == 0
    assert run(env, at(2)) == 1
    assert run(env, at(2, minute=55)) == 0
    assert run(env, at(3)) == 0
    assert run(env, at(7)) == 1
    assert run(env, at(7, hour=13)) == 0
    assert run(env, at(20)) == 0
    r = reminders(env, "d1")
    assert len(r) == 2 and len(env.emails) == 2
    assert r[0]["title"] == "Finish your CargoOne driver sign-up"
    assert r[0]["body"] == "4 of 6 documents left. Upload them in the Driver app (Profile → Documents) so we can check them."
    assert r[0]["data"] == {"type": "docs_reminder", "doc_types": ["vehicle_registration", "vehicle_photos", "profile_photo", "proof_of_address"]}
    assert env.sleeps == [0.6, 0.6]
    log = env.run(env.db.docs_reminder_log.find({}, {"_id": 0}).to_list(10))
    assert sorted(x["kind"] for x in log) == ["r1", "r2"]


def test_all_docs_or_approved_suspended_deleted_get_nothing(reminder_env):
    env = reminder_env
    seed(env, [drv(1), drv(2, status="active"), drv(3, status="suspended"), drv(4, deleted_at="2026-12-31")],
         docs("d1", sorted(REQ)))
    run(env, at(2))
    run(env, at(7))
    assert reminders(env) == []


def test_changes_requested_once_per_request(reminder_env):
    env = reminder_env
    req1 = at(3).isoformat()
    u = drv(1, status="changes_requested", changes_requested_doc_types=["profile_photo"],
            changes_requested_reason="Please use a photo without sunglasses.",
            verification_history=[{"action": "request_changes", "at": req1}], docs_reminder_1_at="x", docs_reminder_2_at="x")
    seed(env, [u, drv(2, status="changes_requested", docs_reminder_1_at="x", docs_reminder_2_at="x")], docs("d1", sorted(REQ)) + docs("d2", sorted(REQ)))
    assert run(env, at(5)) == 0
    assert run(env, at(6, hour=13)) == 1
    assert run(env, at(7, hour=13)) == 0
    r = reminders(env, "d1")
    assert len(r) == 1 and r[0]["title"] == "Your documents need a quick update"
    assert r[0]["body"] == "Please update the documents we asked about in the Driver app (Profile → Documents)."
    assert r[0]["data"] == {"type": "docs_reminder", "doc_types": ["profile_photo"]}
    assert "Profile photo (clear face, no logos)" in env.emails[0]["text"] and "without sunglasses" in env.emails[0]["text"]
    assert reminders(env, "d2") == []
    req2 = at(10).isoformat()
    env.run(env.db.users.update_one({"id": "d1"}, {"$push": {"verification_history": {"action": "request_changes", "at": req2}}}))
    assert run(env, at(12)) == 0
    assert run(env, at(13, hour=14)) == 1
    env.run(env.db.users.update_one({"id": "d1"}, {"$set": {"status": "pending_review"},
                                                   "$push": {"verification_history": {"action": "request_changes", "at": at(20).isoformat()}}}))
    assert run(env, at(25)) == 0
    assert len(reminders(env, "d1")) == 2


def test_outside_uk_hours_waits_for_next_window(reminder_env):
    env = reminder_env
    seed(env, [drv(1)])
    assert run(env, at(2, hour=8, minute=30)) == 0
    assert run(env, at(2, hour=19, minute=5)) == 0
    assert run(env, at(3, hour=7)) == 0
    assert run(env, at(3, hour=9, minute=5)) == 1
    summer = datetime(2027, 6, 1, 8, 30, tzinfo=timezone.utc)
    assert dr.in_window(summer) is True and dr.in_window(summer.replace(hour=18, minute=10)) is False


def test_opted_out_or_test_address_push_only(reminder_env):
    env = reminder_env
    seed(env, [drv(1, announcement_opt_out=True), drv(2, email="dana2@mailbox.example"), drv(3, email=None)])
    assert run(env, at(2)) == 3
    assert len(reminders(env)) == 3 and env.emails == []


def test_lock_two_loops_at_once_send_once(reminder_env):
    env = reminder_env
    seed(env, [drv(1), drv(2)])

    async def both():
        a = dr.run_once(env.db, push=server.push_notification, test_query=server._TEST_USER_QUERY, required=REQ, now=at(2))
        b = dr.run_once(env.db, push=server.push_notification, test_query=server._TEST_USER_QUERY, required=REQ, now=at(2))
        res = await asyncio.gather(a, b)
        await env.drain()
        return res
    res = env.run(both())
    assert sorted(res) == [0, 2] and len(reminders(env)) == 2 and len(env.emails) == 2


def test_disabled_switch(reminder_env, monkeypatch):
    env = reminder_env
    monkeypatch.setenv("DOCS_REMINDERS_ENABLED", "false")
    seed(env, [drv(1)])
    assert run(env, at(2)) == 0 and reminders(env) == []


def test_email_text_plain_names_no_banned_words(reminder_env):
    env = reminder_env
    seed(env, [drv(1)], docs("d1", ["insurance"]))
    run(env, at(2))
    e = env.emails[0]
    assert e["template"] == "docs_reminder" and e["subject"] == "Finish your CargoOne driver sign-up"
    for name in ["Driving licence", "V5C vehicle registration", "Vehicle photos", "Profile photo (clear face, no logos)", "Proof of address"]:
        assert name in e["text"] and name in e["html"]
    assert "Insurance certificate" not in e["text"]
    assert "It's free to join for drivers." in e["text"] and "free to join for drivers" in e["html"]
    assert "Don't want these reminders? Unsubscribe" in e["text"] and "/announcements/unsubscribe?token=" in e["html"]
    assert "Hello Dana," in e["text"] and "https://cargoone.co.uk/driver/documents" in e["text"]
    for blob in (e["subject"], e["text"], re.sub(r"<[^>]+>", " ", e["html"]).replace("Cargo One", "")):
        low = blob.lower()
        for w in BANNED:
            assert w not in low, (w, blob[:60])
    for p in reminders(env):
        assert not any(w in (p["title"] + p["body"]).lower() for w in BANNED)


def test_rate_limited_email_retried_once(reminder_env, monkeypatch):
    env = reminder_env
    calls = []

    async def limited_then_ok(db, **kw):
        calls.append(kw)
        return {"status": "failed", "error": "429 rate limit"} if len(calls) == 1 else {"status": "sent"}

    monkeypatch.setattr(email_mod, "_send_and_log", limited_then_ok)
    seed(env, [drv(1)])
    run(env, at(2))
    assert len(calls) == 2 and env.sleeps == [2.0, 0.6]


def test_start_date_stored_once_when_env_missing(reminder_env, monkeypatch):
    env = reminder_env
    monkeypatch.delenv("DOCS_REMINDER_START_DATE", raising=False)
    first = env.run(dr.start_date(env.db, datetime(2027, 1, 5, 12, tzinfo=timezone.utc)))
    later = env.run(dr.start_date(env.db, datetime(2027, 3, 1, 12, tzinfo=timezone.utc)))
    assert first == later == "2027-01-05"


def test_admin_summary(reminder_env):
    env = reminder_env
    seed(env, [drv(1), drv(2)])
    run(env, at(2))
    s = env.run(dr.summary(env.db, test_query=server._TEST_USER_QUERY, required=REQ, now=at(7, hour=13)))
    assert s["start_date"] == "2026-12-29" and s["enabled"] is True
    assert s["sent_by_day"] == [{"date": "2027-01-01", "r1": 2, "r2": 0, "changes_requested": 0}]
    assert s["due_next"] == {"r1": 0, "r2": 2, "changes_requested": 0, "total": 2}
    api = env.run(server.admin_docs_reminders_summary(_={"role": "admin"}))
    assert api["start_date"] == "2026-12-29"
