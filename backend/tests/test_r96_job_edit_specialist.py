"""2a — edit job, specialist loads, vehicle match, contact guard, photo EXIF stripping.
In-process against an isolated throwaway DB; push/email/route lookups are faked; no real sends."""
import asyncio
import io
import os

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from PIL import Image

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import email as email_svc  # noqa: E402
from services import job_rules as jr  # noqa: E402
from services import job_photos as jp  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_r96_jobs_test"
CUST = {"id": "c1", "role": "customer", "name": "Cust", "email": "c1@example.com", "status": "active"}
ADMIN = {"id": "a1", "role": "admin", "name": "Admin", "email": "a1@example.com"}
VAN = {"id": "d1", "role": "driver", "name": "Van", "email": "d1@example.com", "status": "active", "admin_vehicle_tags": ["large_van"]}
LOW = {"id": "d2", "role": "driver", "name": "Low", "email": "d2@example.com", "status": "active", "admin_vehicle_tags": ["low_loader"]}


async def _noop(*a, **k):
    return {"status": "skipped"}


async def _route(*a, **k):
    return 40.0, 60.0, "test"


def base(**kw):
    d = dict(title="Job", category="furniture", description="A sofa", pickup_address="1 A St", pickup_town="Leeds",
             pickup_lat=53.8, pickup_lng=-1.55, dropoff_address="2 B St", dropoff_town="York", dropoff_lat=53.96,
             dropoff_lng=-1.08, collection_date="2026-12-20", delivery_date="2026-12-21", pricing_type="bidding",
             pickup_country_code="GB", dropoff_country_code="GB")
    d.update(kw)
    return server.JobCreate(**d)


def run(fn):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_r96_jobs_test")
        await client.drop_database(TEST_DB)
        saved = (server.db, server.push_notification, email_svc.send_new_bid_email, server.resolve_route)
        server.db, server.push_notification, email_svc.send_new_bid_email, server.resolve_route = client[TEST_DB], _noop, _noop, _route
        try:
            await server.db.users.insert_many([dict(u) for u in (CUST, ADMIN, VAN, LOW)])
            await fn(server.db)
        finally:
            server.db, server.push_notification, email_svc.send_new_bid_email, server.resolve_route = saved
            await client.drop_database(TEST_DB)
    asyncio.new_event_loop().run_until_complete(go())


def test_contact_guard():
    for t in ["call 07983 299049", "name at gmail dot com", "see www.example.com", "me@x.co.uk", "insta @boatguy", "07983299049"]:
        assert jr.contains_contact_details(t), t
    for t in ["36ft wide-beam boat, 6,400 kg, 11.0 m x 3.4 m x 3.7 m", "Two flights of stairs, no lift", "Collect after 2pm on 12/12"]:
        assert not jr.contains_contact_details(t), t


def test_boat_is_specialist_bid_job_and_only_matching_drivers_bid(monkeypatch):
    async def boom(*a, **k):
        raise AssertionError("pricing engine must not be called")
    import services.pricing as pricing
    monkeypatch.setattr(pricing, "calculate_quote", boom)

    async def t(db):
        j = await server.create_job(base(category="boats", weight_kg=6400, dimensions_l_m=11.0, dimensions_w_m=3.4,
                                         dimensions_h_m=3.7, vehicle_required="boat_transporter"), user=CUST)
        assert j["suggested_price"] is None and j["pricing_type"] == "bidding"
        assert j["weight_kg"] == 6400 and j["dimensions_w_m"] == 3.4
        assert j["specialist"]["vehicle_label"] == "Boat transporter" and j["specialist"]["wide_load"] is True
        with pytest.raises(HTTPException) as e:
            await server.submit_bid(j["id"], server.BidCreate(amount=900), user=VAN)
        assert e.value.status_code == 403 and "Boat transporter" in e.value.detail
        assert (await server.submit_bid(j["id"], server.BidCreate(amount=900), user=LOW))["amount"] == 900
        m = await server.job_vehicle_match(j["id"], user=VAN)
        assert m["allowed"] is False
        with pytest.raises(HTTPException):
            await server.create_job(base(pricing_type="fixed", fixed_price=500, vehicle_required="low_loader"), user=CUST)
    run(t)


def test_small_van_quote_unchanged():
    async def t(db):
        from services.pricing import calculate_quote
        j = await server.create_job(base(weight_kg=80, vehicle_required="small_van"), user=CUST)
        direct = await calculate_quote(db, distance_miles=40.0, duration_minutes=60.0, distance_source="test",
                                       service_type="transport", service_timing="scheduled", transport_category="furniture",
                                       weight_kg=80, volume_m3=None, item_count=None, needs_forklift=False,
                                       needs_loading_help=False, vehicle_details=None)
        assert j["suggested_price"] == direct.driver_charge and "specialist" not in j
    run(t)


def test_edit_bid_fixed_asap_rules_and_history():
    async def t(db):
        j = await server.create_job(base(weight_kg=80), user=CUST)
        b = await server.submit_bid(j["id"], server.BidCreate(amount=100), user=VAN)
        await asyncio.sleep(0.01)
        out = await server.customer_edit_job(j["id"], server.JobEditIn(changes={"dropoff_town": "Hull", "dropoff_address": "3 C St", "weight_kg": 120, "driver_notes": "Ring bell"}), user=CUST)
        assert out["dropoff_town"] == "Hull" and out["edited_by_role"] == "customer" and out["edited_at"]
        hist = await server.job_edit_history(j["id"], user=CUST)
        assert hist[0]["changes"]["dropoff_town"] == {"before": "York", "after": "Hull"}
        assert (await db.bids.find_one({"id": b["id"]}))["job_changed_after_bid"] is True
        with pytest.raises(HTTPException) as e:
            await server.customer_edit_job(j["id"], server.JobEditIn(changes={"driver_notes": "call 07983 299049"}), user=CUST)
        assert e.value.detail == jr.CONTACT_MSG
        await server.admin_edit_job(j["id"], server.JobEditIn(changes={"title": "Sofa move"}), user=ADMIN)
        assert (await server.job_edit_history(j["id"], user=ADMIN))[0]["actor_role"] == "admin"

        f = await server.create_job(base(pricing_type="fixed", fixed_price=150, weight_kg=80), user=CUST)
        for bad in ({"fixed_price": 99}, {"dropoff_town": "Hull"}, {"weight_kg": 10}, {"vehicle_required": "hgv"}):
            with pytest.raises(HTTPException) as e:
                await server.customer_edit_job(f["id"], server.JobEditIn(changes=bad), user=CUST)
            assert e.value.detail == jr.LOCKED_MSG
        ok = await server.customer_edit_job(f["id"], server.JobEditIn(changes={"driver_notes": "Side gate", "description": "Big sofa"}), user=CUST)
        assert ok["fixed_price"] == 150 and ok["driver_notes"] == "Side gate"

        await db.jobs.insert_one({"id": "asap1", "customer_id": "c1", "status": "posted", "service_timing": "asap", "pricing_type": "fixed", "fixed_price": 80})
        with pytest.raises(HTTPException):
            await server.customer_edit_job("asap1", server.JobEditIn(changes={"description": "x"}), user=CUST)
        assert (await server.customer_edit_job("asap1", server.JobEditIn(changes={"driver_notes": "Back door"}), user=CUST))["fixed_price"] == 80

        await db.jobs.update_one({"id": j["id"]}, {"$set": {"status": "accepted", "assigned_driver_id": "d1"}})
        with pytest.raises(HTTPException):
            await server.customer_edit_job(j["id"], server.JobEditIn(changes={"driver_notes": "late"}), user=CUST)
    run(t)


def test_photo_exif_gps_stripped_and_resized():
    img = Image.new("RGB", (3000, 2000), (200, 10, 10))
    exif = Image.Exif()
    exif[0x8825] = {1: "N", 2: (51.0, 30.0, 0.0)}
    buf = io.BytesIO()
    img.save(buf, "JPEG", exif=exif)
    out = jp.process_image(buf.getvalue(), "image/jpeg", "p.jpg")
    res = Image.open(io.BytesIO(out))
    assert max(res.size) == 2000 and not res.getexif().get(0x8825) and "exif" not in res.info
    with pytest.raises(jp.PhotoError):
        jp.process_image(b"x" * (jp.MAX_BYTES + 1), "image/jpeg", "big.jpg")
    with pytest.raises(jp.PhotoError):
        jp.process_image(b"%PDF", "application/pdf", "a.pdf")


def test_photos_only_for_approved_drivers(monkeypatch):
    monkeypatch.setattr(jp, "fetch", lambda path: b"jpegbytes")

    async def t(db):
        j = await server.create_job(base(weight_kg=80), user=CUST)
        await db.job_photos.insert_one({"id": "p1", "job_id": j["id"], "uploaded_by": "c1", "storage_path": "x/p1.jpg",
                                        "is_deleted": False, "created_at": "2026-12-01"})
        for u in (VAN, CUST, ADMIN):
            assert (await server.get_job_photo("p1", user=u)).status_code == 200
            assert len(await server.list_job_photos(j["id"], user=u)) == 1
        for st in ("pending", "on_hold", "suspended", "rejected"):
            d = {**VAN, "id": f"d_{st}", "status": st}
            for call in (server.get_job_photo("p1", user=d), server.list_job_photos(j["id"], user=d)):
                with pytest.raises(HTTPException) as e:
                    await call
                assert e.value.status_code == 404
    run(t)


def test_marketplace_allowed_facebook_contact_blocked():
    for t in ["Bought on Facebook Marketplace, collect from seller", "Found it on Marketplace", "facebook marketplace listing",
              "FB Marketplace sofa"]:
        assert not jr.contains_contact_details(t), t
    for t in ["find me on facebook", "my facebook is Dave Boats", "facebook me", "Facebook Marketplace item, message me on facebook"]:
        assert jr.contains_contact_details(t), t

    async def t(db):
        j = await server.create_job(base(weight_kg=80), user=CUST)
        out = await server.customer_edit_job(j["id"], server.JobEditIn(changes={"title": "Marketplace sofa",
                "description": "From Facebook Marketplace", "driver_notes": "Seller found via Marketplace"}), user=CUST)
        assert out["title"] == "Marketplace sofa"
        with pytest.raises(HTTPException) as e:
            await server.customer_edit_job(j["id"], server.JobEditIn(changes={"driver_notes": "find me on facebook"}), user=CUST)
        assert e.value.status_code == 422 and e.value.detail == jr.CONTACT_MSG
    run(t)


def test_edit_wrong_type_is_clear_422():
    async def t(db):
        j = await server.create_job(base(weight_kg=80), user=CUST)
        cases = [({"weight_kg": "heavy"}, "weight_kg must be a number."), ({"dimensions_w_m": "3m"}, "dimensions_w_m must be a number."),
                 ({"item_count": 2.5}, "item_count must be a whole number."), ({"driver_notes": 123}, "driver_notes must be text."),
                 ({"access": "stairs"}, "access must be an object."), ({"weight_kg": True}, "weight_kg must be a number."),
                 ({"title": None}, "title can't be empty.")]
        for changes, msg in cases:
            with pytest.raises(HTTPException) as e:
                await server.customer_edit_job(j["id"], server.JobEditIn(changes=changes), user=CUST)
            assert e.value.status_code == 422 and e.value.detail == msg, changes
        assert (await server.customer_edit_job(j["id"], server.JobEditIn(changes={"weight_kg": 95}), user=CUST))["weight_kg"] == 95
    run(t)
