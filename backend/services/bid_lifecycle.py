"""Bid lifecycle helpers: replaced / withdrawn / removed_by_admin, customer-facing filters."""
from __future__ import annotations

REMOVE_REASONS = [
    "Vehicle not suitable for this load",
    "Duplicate bid",
    "Driver asked to withdraw",
    "Other",
]
NOTE_MAX = 300
BOOKED_MSG = "This bid can't be withdrawn because the job is already booked."
HIDDEN = {"replaced", "withdrawn", "removed_by_admin"}

# Old bids have no status field; they count as live.
LIVE_QUERY = {"$or": [{"status": "pending"}, {"status": {"$exists": False}}]}


def display_status(b: dict) -> str:
    # Markers survive the accept flow, which marks every other bid "rejected".
    if b.get("removed_at"):
        return "removed_by_admin"
    if b.get("replaced_at"):
        return "replaced"
    if b.get("withdrawn_reason") == "driver_withdrew":
        return "withdrawn"
    return b.get("status") or "pending"


def is_live(b: dict) -> bool:
    return display_status(b) == "pending"


def job_is_open(job: dict) -> bool:
    return job.get("status") == "posted" and not job.get("assigned_driver_id") and not job.get("deleted_at")


def customer_visible(bids: list[dict]) -> list[dict]:
    """Hide replaced/withdrawn/removed bids and keep one bid per driver (accepted, else newest)."""
    keep: dict[str, dict] = {}
    for b in bids:
        if display_status(b) in HIDDEN or b.get("status") == "withdrawn":
            continue
        cur = keep.get(b["driver_id"])
        if cur is None or (cur.get("status") != "accepted" and (
                b.get("status") == "accepted" or (b.get("created_at") or "") > (cur.get("created_at") or ""))):
            keep[b["driver_id"]] = b
    ids = {b["id"] for b in keep.values()}
    return [b for b in bids if b["id"] in ids]


def for_driver(b: dict) -> dict:
    """Driver-safe view: status label + reason label, never the admin note or admin id."""
    out = {k: v for k, v in b.items() if k not in ("remove_note", "removed_by")}
    out["display_status"] = display_status(b)
    return out
