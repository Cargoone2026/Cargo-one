"""Job rules: contact-detail guard, large-load limits, specialist detection, vehicle match."""
from __future__ import annotations

import re
from typing import Optional

CONTACT_MSG = "Contact details can't be shared before booking."
_F = re.IGNORECASE
_CONTACT_PATTERNS = [
    re.compile(r"(?:\+?\d[\s\-().]*){10,}"),  # phone numbers, spaced or not
    re.compile(r"\b07\d{3}\s?\d{3}\s?\d{3}\b"),
    re.compile(r"\b[\w.+\-]+@[\w\-]+\.[\w.\-]+\b"),
    re.compile(r"\b[\w.+\-]+\s*(?:\(at\)|\[at\]|\bat\b)\s*[\w\-]+\s*(?:\(dot\)|\[dot\]|\bdot\b|\.)\s*(?:com|co|uk|net|org|io)\b", _F),
    re.compile(r"\b(?:gmail|hotmail|yahoo|outlook|icloud|aol|live)\s*(?:\.|\bdot\b)\s*(?:com|co|uk)\b", _F),
    re.compile(r"(?:https?://|www\.)\S+", _F),
    re.compile(r"\b[\w\-]{2,}\.(?:com|co\.uk|org\.uk|uk|net|org|io|me|biz)\b", _F),
    re.compile(r"(?:^|\s)@[A-Za-z0-9_.]{3,}"),
    re.compile(r"\b(?:whats\s?app|instagram|insta|facebook|snapchat|telegram|tiktok)\b", _F),
]


# Where the item was bought is fine; "facebook" used for contact is still caught below.
_ALLOWED_PHRASES = re.compile(r"\b(?:facebook|fb)\s*market\s*place\b", _F)


def contains_contact_details(text: Optional[str]) -> bool:
    """Reusable check (job notes/title/description today; chat can upgrade it later)."""
    t = _ALLOWED_PHRASES.sub(" marketplace ", text or "")
    return any(p.search(t) for p in _CONTACT_PATTERNS)


# Input limits for posting and editing.
MAX_WEIGHT_KG = 44000
MAX_LENGTH_M = 25
MAX_WIDTH_M = 5
MAX_HEIGHT_M = 5
NOTES_MAX = 1000


def limits_error(data: dict) -> Optional[str]:
    checks = [("weight_kg", MAX_WEIGHT_KG, "Weight", "kg"), ("dimensions_l_m", MAX_LENGTH_M, "Length", "m"),
              ("dimensions_w_m", MAX_WIDTH_M, "Width", "m"), ("dimensions_h_m", MAX_HEIGHT_M, "Height", "m")]
    for key, cap, label, unit in checks:
        v = data.get(key)
        if v is not None and (v < 0 or v > cap):
            return f"{label} must be between 0 and {cap:,} {unit}."
    return None


# Vehicle types that only exist for specialist jobs (no pricing, Bid Jobs only).
SPECIALIST_ONLY_VEHICLES = {"low_loader", "boat_transporter", "horsebox"}
VEHICLE_LABELS = {
    "low_loader": "Low loader", "boat_transporter": "Boat transporter", "horsebox": "Horsebox",
    "hiab_crane": "HIAB / crane lorry", "7_5_tonne": "7.5t lorry", "18_tonne": "HGV", "articulated_hgv": "HGV",
    "refrigerated": "Refrigerated van", "flatbed_truck": "Flatbed",
}
# Admin driver tags that can carry each job vehicle.
VEHICLE_TAGS = {
    "low_loader": {"low_loader"}, "boat_transporter": {"boat_transporter", "low_loader"}, "horsebox": {"horsebox"},
    "hiab_crane": {"hiab"}, "7_5_tonne": {"7_5t", "hgv"}, "18_tonne": {"hgv"}, "articulated_hgv": {"hgv"},
    "refrigerated": {"refrigerated_van"}, "flatbed_truck": {"flatbed", "low_loader", "hgv"},
}
HEAVY_TAGS = {"7_5t", "hgv", "low_loader", "hiab", "flatbed", "heavy_recovery", "boat_transporter"}
WIDE_TAGS = {"low_loader", "boat_transporter", "heavy_recovery"}
VEHICLE_CARRIER_TAGS = {"car_transporter", "recovery", "heavy_recovery", "low_loader", "flatbed"}


def specialist_info(data: dict, category: Optional[str] = None) -> Optional[dict]:
    """None for ordinary jobs; otherwise what the job needs. `category` is the normalised category key."""
    from services.pricing import HEAVY_SPECIALIST_CATEGORIES, HEAVY_SPECIALIST_MIN_KG
    vk = data.get("vehicle_required")
    w = data.get("weight_kg") or 0
    width = data.get("dimensions_w_m") or 0
    wide = width > 2.55
    heavy_item = category in HEAVY_SPECIALIST_CATEGORIES and w > HEAVY_SPECIALIST_MIN_KG
    if not (vk in SPECIALIST_ONLY_VEHICLES or w > 3500 or wide or heavy_item):
        return None
    if vk in VEHICLE_LABELS:
        label, tags = VEHICLE_LABELS[vk], set(VEHICLE_TAGS[vk])
    elif wide:
        label, tags = "Low loader", set(WIDE_TAGS)
    elif heavy_item and category in ("cars_vehicles", "vans", "caravans") and w <= 3500:
        label, tags = "Car transporter or recovery truck", set(VEHICLE_CARRIER_TAGS)
        if category == "caravans":
            tags.add("caravan_towing")
    else:
        label, tags = ("7.5t lorry" if w <= 7500 else "HGV"), set(HEAVY_TAGS)
    if wide:
        tags = (tags & WIDE_TAGS) or set(WIDE_TAGS)
    return {"vehicle_key": vk, "vehicle_label": label, "wide_load": wide, "required_tags": sorted(tags), "reason": "size"}


def beyond_range_info(data: dict) -> dict:
    return {"vehicle_key": data.get("vehicle_required"), "vehicle_label": "Specialist vehicle",
            "wide_load": False, "required_tags": sorted(HEAVY_TAGS), "reason": "beyond_pricing_range"}


# Rough size order for the "your vehicle may be too small" warning.
TAG_RANK = {"motorbike": 1, "car": 2, "small_van": 3, "large_van": 4, "luton": 5, "recovery": 5, "car_transporter": 5,
            "caravan_towing": 5, "refrigerated_van": 4, "7_5t": 6, "flatbed": 6, "hiab": 6, "heavy_recovery": 7,
            "hgv": 7, "low_loader": 7, "boat_transporter": 7, "horsebox": 6}
VEHICLE_RANK = {"motorcycle_courier": 1, "small_van": 3, "swb_van": 3, "lwb_van": 4, "refrigerated": 4, "luton_van": 5,
                "luton_van_taillift": 5, "recovery_truck": 5, "car_transporter": 5, "7_5_tonne": 6, "flatbed_truck": 6,
                "curtain_side": 6, "hiab_crane": 6, "18_tonne": 7, "articulated_hgv": 7}


def vehicle_match(job: dict, driver_tags: list[str], vehicle_name: Optional[str] = None) -> dict:
    spec = job.get("specialist")
    if spec:
        ok = bool(set(driver_tags or []) & set(spec.get("required_tags") or []))
        msg = None if ok else f"This job needs a {spec.get('vehicle_label')}. Your vehicle doesn't match."
        return {"allowed": ok, "message": msg, "warning": None}
    vk = job.get("vehicle_required")
    need = VEHICLE_RANK.get(vk)
    ranks = [TAG_RANK[t] for t in (driver_tags or []) if t in TAG_RANK]
    warn = None
    if need and ranks and max(ranks) < need:
        warn = f"This job suggests a {vehicle_name or vk}. Only bid if your vehicle can carry it."
    return {"allowed": True, "message": None, "warning": warn}


# ---- Edit job ------------------------------------------------------------
ADDRESS_FIELDS = [f"{side}_{k}" for side in ("pickup", "dropoff")
                  for k in ("address", "town", "lat", "lng", "postcode", "region", "country", "country_code", "place_id")]
SIZE_FIELDS = ["item_count", "weight_kg", "dimensions_l_m", "dimensions_w_m", "dimensions_h_m", "volume_m3", "dimensions"]
DATE_FIELDS = ["collection_date", "delivery_date", "collection_window", "delivery_window"]
EDITABLE = {
    "bid": {"title", "description", "driver_notes", "access", "vehicle_required", *ADDRESS_FIELDS, *SIZE_FIELDS, *DATE_FIELDS},
    "fixed": {"description", "driver_notes", "access", *DATE_FIELDS},
    "asap": {"driver_notes"},
}
# Changes to these mark existing bids "Job details changed after this bid".
MATERIAL_FIELDS = {*ADDRESS_FIELDS, *SIZE_FIELDS, *DATE_FIELDS, "vehicle_required"}
LOCKED_MSG = "To change the route, size or vehicle, please post a new job."


_NUM_FIELDS = {"weight_kg", "dimensions_l_m", "dimensions_w_m", "dimensions_h_m", "volume_m3", "pickup_lat", "pickup_lng",
               "dropoff_lat", "dropoff_lng"}
_TEXT_FIELDS = {"title", "description", "driver_notes", "vehicle_required", "dimensions", *DATE_FIELDS,
                *(f for f in ADDRESS_FIELDS if not f.endswith(("_lat", "_lng")))}
_REQUIRED = {"title", "description", "collection_date", "delivery_date", "pickup_address", "dropoff_address",
             "pickup_lat", "pickup_lng", "dropoff_lat", "dropoff_lng"}


def edit_type_error(changes: dict) -> Optional[str]:
    """Clear message for a wrongly-typed edit value, else None."""
    for k, v in changes.items():
        if v is None:
            if k in _REQUIRED:
                return f"{k} can't be empty."
            continue
        if k in _NUM_FIELDS and (isinstance(v, bool) or not isinstance(v, (int, float))):
            return f"{k} must be a number."
        if k == "item_count" and (isinstance(v, bool) or not isinstance(v, int)):
            return "item_count must be a whole number."
        if k in _TEXT_FIELDS and not isinstance(v, str):
            return f"{k} must be text."
        if k == "access" and not isinstance(v, dict):
            return "access must be an object."
    return None


def job_kind(job: dict) -> str:
    if (job.get("service_timing") or "scheduled") == "asap":
        return "asap"
    return "fixed" if job.get("pricing_type") == "fixed" else "bid"


def can_edit(job: dict) -> bool:
    return job.get("status") == "posted" and not job.get("assigned_driver_id") and not job.get("deleted_at")
