import asyncio
import copy

import pytest

from services.pricing import DEFAULT_PRICING_CONFIG, PricingError, calculate_quote


def quote(cat, kg, m3=None):
    return asyncio.new_event_loop().run_until_complete(calculate_quote(None, distance_miles=215, duration_minutes=230, distance_source="test",
                                       transport_category=cat, weight_kg=kg, volume_m3=m3,
                                       config=copy.deepcopy(DEFAULT_PRICING_CONFIG)))


def pick(cat, kg, m3=None):
    b = quote(cat, kg, m3)
    return b.resolved_vehicle_label, b.to_dict()["driver_charge"]


@pytest.mark.parametrize("cat,kg", [("boats", 2500), ("machinery", 2200), ("cars_vehicles", 2000)])
def test_mid_weight_now_quotes_on_7_5t(cat, kg):
    assert pick(cat, kg)[0] == "7.5t Truck"


# Prices captured from the engine before this change (215 mi / 230 min).
UNCHANGED = [
    ("boats", 1500, None, "3.5t Truck", 1239.84),
    ("boats", 1800, None, "3.5t Truck", 1239.84),
    ("machinery", 1000, None, "3.5t Truck", 1066.0),
    ("boats", 6400, 134.871, "Low Loader / HGV", 3893.87),
    ("man_and_van", 300, 4, "Medium Van (MWB)", 463.91),
    ("house_moves", 800, 12, "Luton / Box Van", 968.62),
    ("furniture", 200, 2, "Luton / Box Van", 639.29),
    ("pallets", 600, 2, "Luton / Box Van", 795.66),
    ("boats", 1500, 20, "3.5t Truck", 1505.52),
]


@pytest.mark.parametrize("cat,kg,m3,label,price", UNCHANGED)
def test_unchanged_vehicle_and_price(cat, kg, m3, label, price):
    assert pick(cat, kg, m3) == (label, price)


def test_large_light_boat_goes_low_loader():
    assert pick("boats", 3000, 90)[0] == "Low Loader / HGV"


def test_machinery_25m3_goes_7_5t():
    assert pick("machinery", 1500, 25)[0] == "7.5t Truck"


def test_boat_6400_still_low_loader():
    assert quote("boats", 6400, 11 * 3.35 * 3.66).resolved_vehicle_key == "low_loader"


def test_non_heavy_limits_unchanged():
    with pytest.raises(PricingError):
        quote("furniture", 500, 120)
