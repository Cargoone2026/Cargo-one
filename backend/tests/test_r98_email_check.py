"""Prompt 3 — sign-up email checks. DNS is mocked; isolated throwaway DB; no real emails."""
import asyncio
import os

import dns.exception
import dns.resolver
import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from starlette.requests import Request
from starlette.responses import Response

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import email as email_svc  # noqa: E402
from services import email_check as ec  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r98_emailcheck_test"
ADMIN = {"id": "a1", "role": "admin", "name": "Admin", "email": "a1@example.com"}
# domain -> {"MX"/"A"/"AAAA": True} ; "NX" = NXDOMAIN ; "TIMEOUT" = DNS timeout
DNS = {
    "company.co.uk": {"MX"}, "company.io": {"A"}, "sub.company.com": {"MX"}, "example.com": {"MX"},
    "nowhere-xyz.com": "NX", "nomail.co.uk": set(), "slow.co.uk": "TIMEOUT",
}
EMAILS = []


async def fake_resolve(self, domain, rtype, lifetime=None):
    v = DNS.get(domain, "NX")
    if v == "NX":
        raise dns.resolver.NXDOMAIN()
    if v == "TIMEOUT":
        raise dns.exception.Timeout()
    if rtype in v:
        return ["ok"]
    raise dns.resolver.NoAnswer()


@pytest.fixture(autouse=True)
def mock_dns_and_email(monkeypatch):
    monkeypatch.setattr(ec.dns.asyncresolver.Resolver, "resolve", fake_resolve)
    ec._cache.clear()
    EMAILS.clear()

    def rec(*a, **k):
        EMAILS.append(k.get("user", {}).get("email") if k else a)

        async def _x():
            return {"status": "skipped"}
        return _x()
    for name in dir(email_svc):
        if name.startswith("send_") and callable(getattr(email_svc, name)):
            monkeypatch.setattr(email_svc, name, rec)


def chk(e):
    return asyncio.new_event_loop().run_until_complete(ec.check_email(e))


def run(fn):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r98_emailcheck_test")
        await client.drop_database(TEST_DB)
        saved = server.db
        server.db = client[TEST_DB]
        try:
            await fn(server.db)
        finally:
            server.db = saved
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def req(ip="10.9.8.7"):
    return Request({"type": "http", "method": "POST", "path": "/", "headers": [], "client": (ip, 1), "query_string": b""})


def reg(email, role="customer", **extra):
    return server.RegisterIn(email=email, name="Test User", password="Passw0rd!long", role=role,
                             phone="07700900123" if role == "driver" else None, **extra)


@pytest.mark.parametrize("email,suggestion", [
    ("name@gnail.com", "name@gmail.com"), ("name@gmail.con", "name@gmail.com"),
    ("name@hotmail.couk", "name@hotmail.co.uk"), ("name@outllok.com", "name@outlook.com"),
    ("name@yahooo.com", "name@yahoo.com"), ("bob@acme.con", "bob@acme.com"), ("bob@acme.co.um", "bob@acme.co.uk"),
    ("bob@charity.org.um", "bob@charity.org.uk"), ("bob@hotmail.cm", "bob@hotmail.com"),
])
def test_blocked_with_suggestion(email, suggestion):
    r = chk(email)
    assert not r["ok"] and r["suggestion"] == suggestion and r["message"] == f"Did you mean {suggestion}?"


@pytest.mark.parametrize("email", ["na me@gmail.com", "name..x@gmail.com", "name@gmail", "name@-bad.com",
                                   ".name@gmail.com", "name.@gmail.com", "name@.gmail.com", "name@bad-.com",
                                   "name@site.c", "name@site.c0m"])
def test_blocked_format(email):
    r = chk(email)
    assert r == {"ok": False, "problem": "format", "suggestion": None, "message": ec.FORMAT_MSG}


@pytest.mark.parametrize("email", ["name@nowhere-xyz.com", "name@nomail.co.uk"])
def test_blocked_no_mail_server(email):
    r = chk(email)
    assert not r["ok"] and r["problem"] == "no_mail_server" and r["message"] == ec.NO_MAIL_MSG


@pytest.mark.parametrize("email", ["name@gmail.com", "name@hotmail.co.uk", "name@company.co.uk", "name@company.io",
                                   "name@sub.company.com", "name@slow.co.uk"])
def test_allowed(email):
    assert chk(email)["ok"] is True


def test_real_tlds_not_blocked_on_other_domains():
    DNS.update({"startup.co": {"MX"}, "brand.cm": {"MX"}, "shop.com.au": {"MX"}, "dev.me": {"A"}})
    for e in ["a@startup.co", "a@brand.cm", "a@shop.com.au", "a@dev.me"]:
        assert chk(e)["ok"] is True, e


def test_dns_cached_and_skipped_for_well_known(monkeypatch):
    calls = []

    async def counting(self, domain, rtype, lifetime=None):
        calls.append(domain)
        return await fake_resolve(self, domain, rtype, lifetime)
    monkeypatch.setattr(ec.dns.asyncresolver.Resolver, "resolve", counting)
    chk("a@company.co.uk")
    chk("b@company.co.uk")
    chk("c@gmail.com")
    assert calls == ["company.co.uk"]


def test_register_blocked_creates_nothing_and_no_email():
    async def t(db):
        for email, msg in [("name@gnail.com", "Did you mean name@gmail.com?"), ("name@nowhere-xyz.com", ec.NO_MAIL_MSG),
                           ("name@hotmail.couk", "Did you mean name@hotmail.co.uk?")]:
            for role in ("customer", "driver"):
                with pytest.raises(HTTPException) as e:
                    await server.register(reg(email, role), req(), Response())
                assert e.value.status_code == 400 and e.value.detail == msg
        assert await db.users.count_documents({}) == 0
        assert EMAILS == []
        out = await server.register(reg("newuser@example.com"), req(), Response())
        assert out["user"]["email"] == "newuser@example.com"
    run(t)


def test_change_unverified_email_blocked_changes_nothing():
    async def t(db):
        await db.users.insert_one({"id": "u1", "email": "old@example.com", "email_canonical": "old@example.com",
                                   "name": "U", "role": "customer", "email_verified": False})
        user = await db.users.find_one({"id": "u1"}, {"_id": 0})
        for email, msg in [("old@gmail.con", "Did you mean old@gmail.com?"), ("old@nowhere-xyz.com", ec.NO_MAIL_MSG),
                           ("old..x@gmail.com", ec.FORMAT_MSG)]:
            with pytest.raises(HTTPException) as e:
                await server.change_unverified_email(server.ChangeUnverifiedEmailIn(email=email), req(), user=user)
            assert e.value.status_code in (400,) and e.value.detail in (msg, "Please enter a valid email address.")
        assert (await db.users.find_one({"id": "u1"}))["email"] == "old@example.com"
        assert EMAILS == []
    run(t)


def test_existing_user_with_bad_email_can_still_log_in():
    async def t(db):
        await db.users.insert_one({"id": "u2", "email": "legacy@gnail.com", "name": "Legacy", "role": "customer",
                                   "password_hash": server.hash_password("Passw0rd!long"), "status": "active",
                                   "created_at": "2025-01-01T00:00:00+00:00"})
        out = await server.login(server.UserLogin(email="legacy@gnail.com", password="Passw0rd!long"), Response())
        assert out["user"]["email"] == "legacy@gnail.com"
    run(t)


def test_admin_email_check_lists_and_changes_nothing():
    async def t(db):
        users = [
            {"id": "t1", "email": "x@gnail.com", "name": "Typo", "role": "customer", "created_at": "2026-12-10T00:00:00+00:00"},
            {"id": "t2", "email": "y@company.co.uk", "name": "Unverified", "role": "driver", "email_verified": False,
             "created_at": "2026-01-01T00:00:00+00:00"},
            {"id": "t3", "email": "z@company.co.uk", "name": "Fresh", "role": "customer", "email_verified": False,
             "created_at": "2999-01-01T00:00:00+00:00"},
            {"id": "t4", "email": "ok@gmail.com", "name": "Fine", "role": "customer", "created_at": "2026-01-01T00:00:00+00:00"},
            {"id": "t5", "email": "gone@nowhere-xyz.com", "name": "Deleted", "role": "customer", "deleted_at": "2026-02-01",
             "created_at": "2026-01-01T00:00:00+00:00"},
            {"id": "t6", "email": "q@nowhere-xyz.com", "name": "NoMx", "role": "customer", "created_at": "2026-03-01T00:00:00+00:00"},
        ]
        await db.users.insert_many([{**u, "deleted_at": u.get("deleted_at")} for u in users])
        before = await db.users.find({}, {"_id": 0}).sort("id", 1).to_list(100)
        out = await server.admin_users_email_check(_=ADMIN)
        by = {r["id"]: r for r in out}
        assert set(by) == {"t1", "t2", "t6"}
        assert by["t1"]["problem"] == "typo" and by["t1"]["suggestion"] == "x@gmail.com"
        assert by["t2"]["problem"] == "unverified_48h" and by["t2"]["email_verified"] is False
        assert by["t6"]["problem"] == "no_mail_server"
        assert [r["id"] for r in out] == ["t1", "t6", "t2"]
        assert await db.users.find({}, {"_id": 0}).sort("id", 1).to_list(100) == before
    run(t)


def test_admin_email_check_access():
    from fastapi.testclient import TestClient
    c = TestClient(server.app)
    assert c.get("/api/admin/users/email-check").status_code == 401
    for role in ("customer", "driver"):
        server.app.dependency_overrides[server.get_current_user] = lambda role=role: {"id": "x", "role": role, "name": "X"}
        try:
            assert c.get("/api/admin/users/email-check").status_code == 403
        finally:
            server.app.dependency_overrides.pop(server.get_current_user, None)
