import asyncio
import os

import pytest
import requests
from motor.motor_asyncio import AsyncIOMotorClient

BASE_URL = os.environ.get("EXPO_PUBLIC_BACKEND_URL", "https://cargo-repo-bridge.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"
ROUTE = dict(pickup_lat=53.4055, pickup_lng=-2.9870, dropoff_lat=53.4808, dropoff_lng=-2.2426)
BASE = dict(title="TEST r89", description="TEST r89", photos=[], pickup_address="Albert Dock, Liverpool L3 4AF",
            pickup_town="Liverpool", dropoff_address="Manchester M1 1AE", dropoff_town="Manchester",
            collection_date="2027-01-20T10:00:00Z", delivery_date="2027-01-20T16:00:00Z", pricing_type="fixed",
            fixed_price=100, service_timing="asap", **ROUTE)
TRANSPORT = dict(service_type="transport", category="furniture_delivery", transport_category="furniture")


@pytest.fixture(scope="module")
def session():
    r = requests.post(f"{API}/auth/login", json={"email": "testcustomer@example.com", "password": "CustomerTest12345!"}, timeout=30)
    r.raise_for_status()
    s = requests.Session()
    s.headers["Authorization"] = f"Bearer {r.json()['access_token']}"
    s.created = []
    yield s
    if s.created:
        async def cleanup():
            db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
            await db.jobs.delete_many({"id": {"$in": s.created}, "title": "TEST r89"})
        asyncio.run(cleanup())


def post(s, extra):
    r = s.post(f"{API}/jobs", json={**BASE, **extra}, timeout=60)
    if r.ok:
        s.created.append(r.json()["id"])
    return r


def quote(s, extra):
    body = {**ROUTE, "urgency": "asap", "service_type": extra["service_type"],
            "weight_kg": extra.get("weight_kg"), "volume_m3": extra.get("volume_m3")}
    if extra["service_type"] == "breakdown_recovery":
        body["vehicle_class"] = "car"
    return s.post(f"{API}/asap/quote", json=body, timeout=60)


def test_14m3_saved_matches_quote(session):
    job = dict(TRANSPORT, weight_kg=300, dimensions_l_m=3.5, dimensions_w_m=2, dimensions_h_m=2, volume_m3=14)
    r, q = post(session, job), quote(session, job).json()
    assert r.status_code == 200, r.text
    assert r.json()["suggested_price"] == q["driver_charge"]
    assert r.json()["recommended_vehicle"] == q["resolved_vehicle_label"] == "Luton"


def test_no_size_unchanged(session):
    job = dict(TRANSPORT, weight_kg=50)
    r = post(session, job)
    assert r.status_code == 200, r.text
    assert r.json()["suggested_price"] == quote(session, job).json()["driver_charge"]


def test_recovery_unchanged(session):
    job = dict(service_type="breakdown_recovery", category="recovery",
               vehicle_details={"make": "Ford", "model": "Focus", "type": "car", "weight_class": "car"})
    r = post(session, job)
    assert r.status_code == 200, r.text
    assert r.json()["suggested_price"] == quote(session, job).json()["driver_charge"]


def test_over_100m3_refused_like_quote(session):
    job = dict(TRANSPORT, weight_kg=500, dimensions_l_m=6, dimensions_w_m=5, dimensions_h_m=4, volume_m3=120)
    r, q = post(session, job), quote(session, job)
    assert r.status_code == q.status_code == 422
    assert r.json()["detail"]["code"] == q.json()["detail"]["code"]
