import os

import pytest
import requests
from motor.motor_asyncio import AsyncIOMotorClient

from server import _job_volume_m3

BASE_URL = os.environ.get("EXPO_PUBLIC_BACKEND_URL", "https://cargo-repo-bridge.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"
ROUTE = dict(pickup_lat=53.4055, pickup_lng=-2.9870, dropoff_lat=51.3870, dropoff_lng=-0.5090)
BASE = dict(description="TEST r88", photos=[], pickup_address="Albert Dock, Liverpool L3 4AF", pickup_town="Liverpool",
            dropoff_address="Chertsey KT16 8AP", dropoff_town="Chertsey", collection_date="2027-01-20",
            delivery_date="2027-01-21", pricing_type="bidding", pickup_country_code="GB", dropoff_country_code="GB", **ROUTE)
BOAT = dict(category="boats", weight_kg=6400, dimensions_l_m=11.0, dimensions_w_m=3.35, dimensions_h_m=3.66, volume_m3=11.0 * 3.35 * 3.66)


@pytest.fixture(scope="module")
def session():
    r = requests.post(f"{API}/auth/login", json={"email": "testcustomer@example.com", "password": "CustomerTest12345!"}, timeout=30)
    r.raise_for_status()
    s = requests.Session()
    s.headers["Authorization"] = f"Bearer {r.json()['access_token']}"
    s.created = []
    yield s
    if s.created:
        import asyncio
        async def cleanup():
            db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
            await db.jobs.delete_many({"id": {"$in": s.created}})
        asyncio.run(cleanup())


def post(s, extra):
    r = s.post(f"{API}/jobs", json={**BASE, "title": "TEST r88", **extra}, timeout=60)
    if r.ok:
        s.created.append(r.json()["id"])
    return r


def quote(s, category, weight_kg, volume_m3=None):
    p = {**ROUTE, "category": category, "weight_kg": weight_kg}
    if volume_m3:
        p["volume_m3"] = volume_m3
    r = s.get(f"{API}/quote/estimate", params=p, timeout=60)
    r.raise_for_status()
    return r.json()["suggested_price"]


def test_helper_order():
    assert _job_volume_m3({"volume_m3": 2.5, "dimensions_l_m": 1, "dimensions_w_m": 1, "dimensions_h_m": 1}) == 2.5
    assert _job_volume_m3({"volume_m3": 0, "dimensions_l_m": 2, "dimensions_w_m": 1, "dimensions_h_m": 1}) == 2.0
    assert _job_volume_m3({"length_m": 1.2, "width_m": 1, "height_m": 1}) == pytest.approx(1.2)
    assert _job_volume_m3({"dimensions_l_m": 2, "dimensions_w_m": 1}) is None
    assert _job_volume_m3({}) is None


def test_boat_saved_price_matches_quote(session):
    r = post(session, BOAT)
    assert r.status_code == 200, r.text
    # 2a: Bid Jobs over 3,500 kg are specialist — no suggested price, pricing engine not called.
    assert r.json()["suggested_price"] is None and r.json()["specialist"]["vehicle_label"]


def test_furniture_dimensions_only_uses_volume(session):
    r = post(session, dict(category="furniture", weight_kg=500, dimensions_l_m=4, dimensions_w_m=2.5, dimensions_h_m=2.5))
    assert r.status_code == 200, r.text
    assert r.json()["suggested_price"] == quote(session, "furniture", 500, 25.0)
    assert r.json()["suggested_price"] != quote(session, "furniture", 500)


def test_no_sizes_price_unchanged(session):
    r = post(session, dict(category="furniture", weight_kg=100))
    assert r.status_code == 200, r.text
    assert r.json()["suggested_price"] == quote(session, "furniture", 100)


def test_non_heavy_over_100m3_refused(session):
    r = post(session, dict(category="furniture", weight_kg=500, dimensions_l_m=6, dimensions_w_m=5, dimensions_h_m=4, volume_m3=120))
    # 2a: beyond the engine's range a Bid Job is saved as specialist with no price (was 422).
    assert r.status_code == 200, r.text
    assert r.json()["suggested_price"] is None and r.json()["specialist"]  # 5 m wide → wide-load specialist


def test_legacy_length_payload_still_accepted(session):
    r = post(session, dict(category="furniture", weight_kg=100, length_m=1.2, width_m=0.8, height_m=0.9))
    assert r.status_code == 200, r.text
