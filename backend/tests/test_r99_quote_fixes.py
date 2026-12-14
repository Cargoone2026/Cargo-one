"""Post Job quote fixes — heavy specialist 1,840 kg rule, weight-first pick, Low Loader / Flatbed label.
In-process against an isolated throwaway DB; routes, pushes and emails faked. Old behaviour = the HEAD
versions of services/pricing.py and services/asap_pricing.py loaded from git."""
import asyncio
import os
import subprocess
import sys
import types

import pytest
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import asap_pricing, job_rules as jr, pricing  # noqa: E402
from services import email as email_svc  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r99_quote_test"
CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}
BASE_COMMIT = os.environ.get("R99_BASE_COMMIT", "3183328")


def _old(module_path: str, name: str):
    src = subprocess.check_output(["git", "show", f"{BASE_COMMIT}:backend/{module_path}"],
                                  cwd=os.path.join(os.path.dirname(__file__), "..", ".."))
    mod = types.ModuleType(name)
    sys.modules[name] = mod
    exec(compile(src, name, "exec"), mod.__dict__)
    return mod


OLD_PRICING = _old("services/pricing.py", "old_pricing")
OLD_ASAP = _old("services/asap_pricing.py", "old_asap_pricing")


async def _noop(*a, **k):
    return {"status": "skipped"}


async def _route(*a, **k):
    return 40.0, 60.0, "test"


def base(**kw):
    d = dict(title="Job", category="boats_marine", description="A boat", pickup_address="1 A St", pickup_town="Leeds",
             pickup_lat=53.8, pickup_lng=-1.55, dropoff_address="2 B St", dropoff_town="York", dropoff_lat=53.96,
             dropoff_lng=-1.08, collection_date="2026-12-28", delivery_date="2026-12-29", pricing_type="bidding",
             pickup_country_code="GB", dropoff_country_code="GB")
    d.update(kw)
    return server.JobCreate(**d)


def run(fn):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r99_quote_test")
        await client.drop_database(TEST_DB)
        saved = (server.db, server.push_notification, email_svc.send_new_bid_email, server.resolve_route)
        server.db, server.push_notification, email_svc.send_new_bid_email, server.resolve_route = client[TEST_DB], _noop, _noop, _route
        try:
            await server.db.users.insert_one(dict(CUST))
            await fn(server.db)
        finally:
            server.db, server.push_notification, email_svc.send_new_bid_email, server.resolve_route = saved
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def quote(mod, category, w, v=None):
    return asyncio.new_event_loop().run_until_complete(mod.calculate_quote(
        None, distance_miles=40.0, duration_minutes=60.0, distance_source="test", transport_category=category,
        weight_kg=w, volume_m3=v, config=mod._deep_copy(mod.DEFAULT_PRICING_CONFIG)))


@pytest.mark.parametrize("category", ["boats", "machinery", "cars_vehicles"])
def test_bid_job_heavy_specialist_threshold(category):
    async def t(db):
        for w, spec in [(2500, True), (1840, False), (1841, True)]:
            j = await server.create_job(base(category=category, weight_kg=w), user=CUST)
            assert bool(j.get("specialist")) is spec, (category, w)
            if spec:
                assert j.get("suggested_price") is None and j["specialist"]["vehicle_label"] == "7.5t lorry"
            else:
                assert j.get("suggested_price")
    run(t)


def test_furniture_heavy_not_specialist_by_category_rule():
    assert jr.specialist_info({"weight_kg": 2500}, "furniture_delivery") is None
    assert jr.specialist_info({"weight_kg": 2500}, "boats_marine")["reason"] == "size"

    async def t(db):
        j = await server.create_job(base(category="furniture", weight_kg=2500), user=CUST)
        # Not the new category rule: 2,500 kg furniture is still over the 3.5t limit, so 2a's existing
        # "beyond pricing range" Bid Job behaviour applies unchanged.
        assert j["specialist"]["reason"] == "beyond_pricing_range"
    run(t)


def test_fixed_price_boat_unchanged():
    async def t(db):
        j = await server.create_job(base(pricing_type="fixed", fixed_price=500, weight_kg=2500), user=CUST)
        assert j.get("specialist") is None
        old = await OLD_PRICING.calculate_quote(
            None, distance_miles=40.0, duration_minutes=60.0, distance_source="test", transport_category="boats_marine",
            weight_kg=2500, config=OLD_PRICING._deep_copy(OLD_PRICING.DEFAULT_PRICING_CONFIG))
        assert j["suggested_price"] == old.driver_charge
    run(t)


def test_edit_bid_boat_to_heavy_becomes_specialist():
    async def t(db):
        j = await server.create_job(base(weight_kg=1500), user=CUST)
        assert j.get("specialist") is None and j.get("suggested_price")
        out = await server.customer_edit_job(j["id"], server.JobEditIn(changes={"weight_kg": 2500}), user=CUST)
        assert out["specialist"] and out["specialist"]["vehicle_label"] == "7.5t lorry" and out.get("suggested_price") is None
    run(t)


def test_light_long_boat_priced_as_3_5t_truck():
    v = 7.0 * 2.4 * 2.2
    new = quote(pricing, "boats_marine", 800, v)
    assert new.resolved_vehicle_key == "3_5t_truck"
    assert quote(OLD_PRICING, "boats_marine", 800, v).resolved_vehicle_key == "low_loader"
    heavy_new, heavy_old = quote(pricing, "boats_marine", 2000, v), quote(OLD_PRICING, "boats_marine", 2000, v)
    assert (heavy_new.resolved_vehicle_key, heavy_new.driver_charge) == (heavy_old.resolved_vehicle_key, heavy_old.driver_charge)


@pytest.mark.parametrize("w,v", [(50, 0.5), (150, 2), (300, 4), (800, 10), (900, 16), (1500, 20)])
def test_furniture_quotes_unchanged(w, v):
    a, b = quote(pricing, "furniture_delivery", w, v), quote(OLD_PRICING, "furniture_delivery", w, v)
    assert (a.resolved_vehicle_key, a.driver_charge) == (b.resolved_vehicle_key, b.driver_charge)


def test_labels():
    veh = pricing.DEFAULT_PRICING_CONFIG["vehicles"]
    old = OLD_PRICING.DEFAULT_PRICING_CONFIG["vehicles"]
    assert veh["low_loader"]["label"] == "Low Loader / Flatbed"
    assert {k: v for k, v in veh["low_loader"].items() if k != "label"} == {k: v for k, v in old["low_loader"].items() if k != "label"}
    assert veh["heavy_recovery"] == old["heavy_recovery"] and veh["heavy_recovery"]["label"] == "Heavy Recovery / Lowloader"


def test_constant_single_source():
    assert pricing.HEAVY_SPECIALIST_MIN_KG == 1840
    assert not hasattr(jr, "HEAVY_SPECIALIST_MIN_KG")


@pytest.mark.parametrize("kw", [
    dict(service_type="transport", urgency="asap", weight_kg=200, volume_m3=3),
    dict(service_type="transport", urgency="same_day", weight_kg=900, volume_m3=12),
    dict(service_type="breakdown_recovery", urgency="emergency", vehicle_class="car"),
])
def test_asap_quotes_unchanged(kw):
    def go(mod):
        return asyncio.new_event_loop().run_until_complete(mod.calculate_asap_quote(
            None, distance_miles=25.0, duration_minutes=40.0, distance_source="test", when_iso="2026-12-15T10:00:00+00:00",
            config=mod._deep_copy(mod.ASAP_DEFAULT_CONFIG), **kw))
    a, b = go(asap_pricing), go(OLD_ASAP)
    assert a.driver_charge == b.driver_charge
