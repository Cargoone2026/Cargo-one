"""New-offer email total, optional customer cancel reason, deposit -> booking fee wording. Throwaway DB, no network."""
import asyncio
import os
import re
from pathlib import Path

import pytest
from dotenv import load_dotenv
from fastapi import HTTPException
from motor.motor_asyncio import AsyncIOMotorClient

load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
import server  # noqa: E402
from services import email as e  # noqa: E402

TEST_DB = os.environ["DB_NAME"] + "_cancel_reason_wording_test"
CUST = {"id": "c1", "role": "customer", "name": "Cara Cust", "email": "c1@mailbox.co.uk"}
GBP = re.compile(r"£\d[\d,]*\.\d\d")


def bid(**kw):
    base = dict(customer_name="Cara", driver_name="Dan D.", job_title="Sofa", amount=180.0, eta_hours=None,
                driver_rating=4.8, verified_driver=True, review_url="https://cargoone.co.uk/customer/job/j1", review_count=3)
    base.update(kw)
    return e.render_new_bid(**base)


def test_new_offer_subject_shows_total_with_booking_fee():
    s, h, t = bid(booking_fee=20.0)
    assert s == "New offer: £200.00 total from Dan D. — Cargo One"
    assert t.splitlines()[0] == "New offer: £200.00 total from Dan D."
    assert "£200.00 total from Dan D." in h
    assert "Document-checked" in h and "[Document-checked]" in t
    assert "Verified" not in h and "Verified" not in t


def test_new_offer_subject_unchanged_without_booking_fee():
    s, h, t = bid(booking_fee=None)
    assert s == "New offer: £180.00 from Dan D. — Cargo One"
    assert t.splitlines()[0] == "New offer: £180.00 from Dan D."
    assert "total from" not in s


def test_new_offer_badge_hidden_when_not_checked():
    s, h, t = bid(booking_fee=20.0, verified_driver=False)
    assert "Document-checked" not in h and "[Document-checked]" not in t


CASES = {
    "deposit_receipt": (e.render_deposit_receipt, dict(name="Cara", booking_ref="abcdef123456", amount=35.0, pickup="London", dropoff="Leeds", service_type="transport", balance_due=165.0, fee_percent=17.5, driver_charge=200.0)),
    "booking_confirmation": (e.render_booking_confirmation, dict(name="Cara", booking_ref="abcdef123456", pickup="London", dropoff="Leeds", service_type="transport", pricing_type="fixed", total=200.0, deposit_paid=35.0, balance_due=165.0)),
    "customer_driver_accepted": (e.render_customer_driver_accepted, dict(customer_name="Cara", driver_name="Dan D.", job_title="Sofa", pickup="London", dropoff="Leeds", accepted_price=180.0, pay_deposit_url="https://cargoone.co.uk/customer/booking/b1")),
    "driver_cancellation_notice": (e.render_driver_cancellation_notice, dict(name="Dan", booking_ref="abcdef123456", pickup="London", dropoff="Leeds", cancellation_fee=10.0, refund_amount=25.0)),
    "driver_cancelled_booking": (e.render_driver_cancelled_booking, dict(name="Cara", booking_ref="abcdef123456", pickup="London", dropoff="Leeds", reason_label="Vehicle issue", reassigning=False, is_asap=False)),
}
# Captured from the same renderers before the wording change.
AMOUNTS_BEFORE = {
    "deposit_receipt": {"html": ["£165.00", "£200.00", "£235.00", "£35.00", "£35.00", "£35.00"], "text": ["£165.00", "£200.00", "£235.00", "£35.00", "£35.00"]},
    "booking_confirmation": {"html": ["£165.00", "£200.00", "£35.00"], "text": ["£165.00", "£200.00", "£35.00"]},
    "customer_driver_accepted": {"html": ["£180.00"], "text": ["£180.00"]},
    "driver_cancellation_notice": {"html": ["£10.00", "£25.00"], "text": ["£10.00", "£25.00"]},
    "driver_cancelled_booking": {"html": [], "text": []},
}


def render(name):
    fn, kw = CASES[name]
    return fn(**kw)


@pytest.mark.parametrize("name", list(CASES))
def test_amounts_identical_to_before(name):
    s, h, t = render(name)
    assert sorted(GBP.findall(h)) == AMOUNTS_BEFORE[name]["html"]
    assert sorted(GBP.findall(t)) == AMOUNTS_BEFORE[name]["text"]


@pytest.mark.parametrize("name", list(CASES))
def test_no_deposit_word_in_changed_emails(name):
    s, h, t = render(name)
    # Drop URLs/attribute values (code names may contain "deposit"), then check the words people read.
    visible = re.sub(r'href="[^"]*"', "", h) + " " + re.sub(r"https?://\S+", "", t) + " " + s
    assert "deposit" not in visible.lower()


def test_new_wording_in_emails():
    s, h, t = render("deposit_receipt")
    assert s.startswith("Booking fee received — ")
    assert "we've received your booking fee and" in h and "Booking fee paid now" in h and "Booking fee paid now: £35.00" in t
    assert "Booking fee received — booking abcdef12" in t and "Booking fee of £35.00 received" in h
    s, h, t = render("booking_confirmation")
    assert "Booking fee paid</td>" in h and "Booking fee paid: £35.00" in t
    s, h, t = render("driver_cancellation_notice")
    assert "from the customer's booking fee under" in h and "retained from customer's booking fee: £10.00" in t
    s, h, t = render("customer_driver_accepted")
    assert s == "Driver accepted your job — pay the booking fee to confirm"
    assert "please pay the booking fee now." in h and ">Pay booking fee & confirm</a>" in h
    s, h, t = render("driver_cancelled_booking")
    assert "refund of your booking fee, you can cancel" in h


def test_new_wording_in_server_texts():
    src = Path(server.__file__).read_text()
    for new in ["Your booking fee is already paid.", "New job assigned — booking fee already paid",
                "Pay the booking fee to confirm.", "Waiting for the customer to pay the booking fee.",
                '"Booking confirmed!"', "The customer paid the booking fee. Contact details are unlocked. Proceed to pickup.",
                "Booking fee paid. Driver contact details are now unlocked.", "Chat unlocks once the booking fee is paid",
                'push("deposit_paid", "Booking fee paid",']:
        assert new in src, new
    for old in ["Your deposit is already paid.", "New job assigned — deposit already paid", "Pay deposit to confirm.",
                "Waiting for customer deposit.", '"Deposit received!"', "Customer paid the deposit.",
                '"Deposit paid. Driver contact', "Chat unlocks after deposit payment", '"Deposit received",']:
        assert old not in src, old


def run_cancel(job, body, booking=None, call_body=True):
    async def go():
        client = AsyncIOMotorClient(os.environ["MONGO_URL"])
        assert TEST_DB.endswith("_cancel_reason_wording_test")
        await client.drop_database(TEST_DB)
        db = client[TEST_DB]
        old = server.db
        server.db = db
        try:
            await db.jobs.insert_one(dict({"id": "j1", "customer_id": "c1", "status": "posted", "assigned_driver_id": None,
                                           "title": "Sofa"}, **job))
            if booking:
                await db.bookings.insert_one(dict({"id": "b1", "job_id": "j1"}, **booking))
            try:
                res = await (server.customer_cancel_job("j1", body, user=CUST) if call_body
                             else server.customer_cancel_job("j1", user=CUST))
            except HTTPException as ex:
                res = ("err", ex.status_code, ex.detail)
            saved = await db.jobs.find_one({"id": "j1"}, {"_id": 0})
            return res, saved
        finally:
            server.db = old
            await client.drop_database(TEST_DB)
    return asyncio.new_event_loop().run_until_complete(go())


@pytest.mark.parametrize("body", [{}, None])
def test_cancel_without_reason_works_as_before(body):
    res, job = run_cancel({}, body)
    assert res["ok"] is True and job["status"] == "cancelled" and job["cancelled_by"] == "customer"
    assert "cancel_reason" not in job and "cancel_note" not in job


def test_cancel_called_without_body_argument():
    res, job = run_cancel({}, None, call_body=False)
    assert res["ok"] and job["status"] == "cancelled" and "cancel_reason" not in job


def test_cancel_reason_saved():
    res, job = run_cancel({}, {"reason": "no_offers", "note": "Too slow"})
    assert res["ok"] and job["cancel_reason"] == "no_offers" and job["cancel_reason_label"] == "No offers yet"
    assert job["cancel_note"] == "Too slow" and job["status"] == "cancelled"


def test_unknown_reason_saved_as_other():
    res, job = run_cancel({}, {"reason": "something_weird"})
    assert job["cancel_reason"] == "other" and job["cancel_reason_label"] == "Other" and job["cancel_note"] is None


@pytest.mark.parametrize("note", ["call me on 07700 900123", "email me at cara@mailbox.co.uk"])
def test_note_with_contact_details_dropped(note):
    res, job = run_cancel({}, {"reason": "other", "note": note})
    assert res["ok"] and job["status"] == "cancelled" and job["cancel_note"] is None and job["cancel_reason"] == "other"


def test_long_note_cut_to_300():
    res, job = run_cancel({}, {"reason": "plans_changed", "note": "a" * 450})
    assert job["status"] == "cancelled" and len(job["cancel_note"]) == 300


def test_accepted_driver_still_409():
    res, job = run_cancel({"assigned_driver_id": "d1"}, {"reason": "no_offers"})
    assert res[0] == "err" and res[1] == 409 and res[2].startswith("A driver has already accepted this job.")
    assert job["status"] == "posted" and "cancel_reason" not in job


def test_paid_booking_still_409():
    res, job = run_cancel({}, {"reason": "no_offers"}, booking={"payment_status": "paid"})
    assert res[0] == "err" and res[1] == 409 and res[2] == "This job has a paid booking. Cancel via the booking so refund rules apply."
    assert job["status"] == "posted"
