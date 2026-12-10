import asyncio
import os
import uuid

import pytest
import requests
from motor.motor_asyncio import AsyncIOMotorClient

BASE_URL = os.environ.get("EXPO_PUBLIC_BACKEND_URL", "https://cargo-repo-bridge.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"
EMAILS = []


def _db():
    return AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]


def clear_attempts():
    async def run():
        await _db().signup_attempts.delete_many({"kind": "register"})
    asyncio.new_event_loop().run_until_complete(run())


@pytest.fixture(scope="module", autouse=True)
def cleanup():
    clear_attempts()
    yield
    async def drop():
        db = _db()
        ids = [u["id"] async for u in db.users.find({"email": {"$in": EMAILS}}, {"id": 1})]
        await db.users.delete_many({"id": {"$in": ids}})
        await db.email_verifications.delete_many({"user_id": {"$in": ids}})
        await db.signup_attempts.delete_many({"user_id": {"$in": ids}})
    asyncio.new_event_loop().run_until_complete(drop())


def register(**extra):
    email = f"r92_{uuid.uuid4().hex[:8]}@example.com"
    EMAILS.append(email)
    body = {"email": email, "password": "TestPass123!", "name": "TEST r92", **extra}
    return requests.post(f"{API}/auth/register", json=body, timeout=30)


WEB_DRIVER = dict(role="driver", phone="07912 345678", town="Chatham", postcode="ME4 4AA", signup_source="web")


def test_web_driver_complete_ok():
    assert register(**WEB_DRIVER).status_code == 200


@pytest.mark.parametrize("field,msg", [("town", "Please enter your town or city."), ("postcode", "Please enter your postcode.")])
def test_web_driver_missing_address_blocked(field, msg):
    r = register(**{**WEB_DRIVER, field: ""})
    assert r.status_code == 400 and r.json()["detail"] == msg


def test_driver_missing_phone_blocked():
    r = register(**{**WEB_DRIVER, "phone": ""})
    assert r.status_code == 400


@pytest.mark.parametrize("phone", ["07700 900 123", "+44 7700 900000", "07700900999"])
def test_driver_fictional_phone_rejected(phone):
    r = register(**{**WEB_DRIVER, "phone": phone})
    assert r.status_code == 400 and r.json()["detail"] == "Please enter your own UK mobile number."


def test_app_driver_without_address_unchanged():
    assert register(role="driver", phone="07912 345678").status_code == 200


def test_customer_unchanged():
    clear_attempts()
    assert register(role="customer").status_code == 200
    assert register(role="customer", phone="07700 900 123").status_code == 200
