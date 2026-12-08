import asyncio
import copy

import pytest

from services.pricing import DEFAULT_PRICING_CONFIG, PricingError, calculate_quote


def quote(cat, kg, m3, miles=215, mins=230):
    cfg = copy.deepcopy(DEFAULT_PRICING_CONFIG)
    return asyncio.run(calculate_quote(None, distance_miles=miles, duration_minutes=mins, distance_source="test",
                                       transport_category=cat, weight_kg=kg, volume_m3=m3, config=cfg))


def test_low_loader_rates_match_heavy_recovery():
    v = DEFAULT_PRICING_CONFIG["vehicles"]
    lo, hr = v["low_loader"], v["heavy_recovery"]
    for k in ("base_charge", "per_mile", "per_minute", "minimum_charge", "capacity_kg"):
        assert lo[k] == hr[k]
    assert lo["label"] == "Low Loader / HGV" and not lo.get("recovery")


def test_heavy_boat_posts_on_low_loader():
    b = quote("boats", 6400, 11 * 3.35 * 3.66)
    assert b.resolved_vehicle_key == "low_loader"
    assert b.resolved_vehicle_label == "Low Loader / HGV"


@pytest.mark.parametrize("cat", ["machinery", "shipping_containers", "static_caravans", "cars_vehicles", "agricultural"])
def test_heavy_specialist_categories_use_low_loader(cat):
    assert quote(cat, 8000, 150).resolved_vehicle_key == "low_loader"


def test_light_boat_unchanged():
    b = quote("boats", 1500, 4)
    assert b.resolved_vehicle_key == "3_5t_truck"


def test_unchanged_categories_keep_vehicle():
    assert quote("furniture", 200, 2, 20, 45).resolved_vehicle_key == "luton_van"
    assert quote("house_moves", 800, 12, 30, 60).resolved_vehicle_key == "luton_van"


def test_other_category_still_rejects_over_100m3():
    with pytest.raises(PricingError) as e:
        quote("furniture", 500, 120)
    assert e.value.code == "volume_too_large"
