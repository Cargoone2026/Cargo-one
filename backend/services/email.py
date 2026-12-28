"""Cargo One transactional email service.

Thin async-safe wrapper around the Resend SDK. Every send is logged to Mongo
(`email_log` collection) regardless of provider outcome, and failures are
swallowed by the public helpers — the caller (booking flow, refund flow,
password reset, …) MUST NOT be interrupted by email delivery issues.

If `RESEND_API_KEY` is empty or not set (e.g. cargoone.co.uk domain not yet
verified) the service records the attempt as `skipped` and returns cleanly.

The single branded template shipped with Session D is the Deposit Receipt.
All future templates follow the same pattern: pure function returning
`(subject, html, text)`. Adding a new template is a ~30-line addition
plus one call site.
"""
from __future__ import annotations

import asyncio
import logging
import os
from datetime import datetime, timezone
from typing import Any

import resend

logger = logging.getLogger(__name__)

_BRAND_PRIMARY = "#111111"
_BRAND_ACCENT = "#D62828"
_BRAND_MUTED = "#6B7280"


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def _sender() -> str:
    return os.environ.get("EMAIL_FROM") or "noreply@cargoone.co.uk"


def _is_test_address(to: str) -> bool:
    """Reserved test domains (example.com/org/net, *.example, *.test) are never delivered."""
    domain = (to or "").rsplit("@", 1)[-1].strip().lower()
    return domain.endswith((".example", ".test")) or any(domain == d or domain.endswith("." + d) for d in ("example.com", "example.org", "example.net"))


def _configured() -> bool:
    return bool((os.environ.get("RESEND_API_KEY") or "").strip())


async def _send_and_log(
    db,
    *,
    to: str,
    subject: str,
    html: str,
    text: str | None,
    template: str,
    booking_id: str | None = None,
    user_id: str | None = None,
    from_addr: str | None = None,
    reply_to: str | None = None,
    headers: dict[str, str] | None = None,
) -> dict[str, Any]:
    """Fire a Resend email in a background thread and audit-log the outcome.

    NEVER raises — a failure at any layer is captured on the log doc.

    `from_addr` overrides the default `EMAIL_FROM` for this send (e.g. so
    admin-desk replies leave the customer's inbox with `admin@cargoone.co.uk`
    as the visible sender). `reply_to` lets replies route back to a specific
    mailbox regardless of the from address.
    """
    sender = from_addr or _sender()
    entry: dict[str, Any] = {
        "at": _now_iso(),
        "to": to,
        "template": template,
        "booking_id": booking_id,
        "user_id": user_id,
        "subject": subject,
        "provider": "resend",
        "sender": sender,
        "reply_to": reply_to,
        "status": "pending",
        "provider_id": None,
        "error": None,
    }

    if _is_test_address(to):
        entry.update(status="skipped", reason="test_address")
        try:
            await db.email_log.insert_one(entry)
        except Exception:
            pass
        return {"status": "skipped", "reason": "test_address"}

    if not _configured():
        entry["status"] = "skipped"
        entry["error"] = "RESEND_API_KEY not configured — email not sent"
        try:
            await db.email_log.insert_one(entry)
        except Exception:  # pragma: no cover — log failure must not crash
            pass
        logger.info("email SKIPPED (no api key): template=%s to=%s", template, to)
        return {"status": "skipped"}

    try:
        resend.api_key = os.environ["RESEND_API_KEY"]
        params = {"from": sender, "to": [to], "subject": subject, "html": html}
        if text:
            params["text"] = text
        if reply_to:
            params["reply_to"] = reply_to
        if headers:
            params["headers"] = headers
        resp = await asyncio.to_thread(resend.Emails.send, params)
        entry["status"] = "sent"
        entry["provider_id"] = resp.get("id") if isinstance(resp, dict) else None
    except Exception as e:  # pragma: no cover — best-effort
        entry["status"] = "failed"
        entry["error"] = str(e)[:500]
        logger.warning("email FAILED: template=%s to=%s err=%s", template, to, e)

    try:
        await db.email_log.insert_one(entry)
    except Exception:
        pass
    return {"status": entry["status"], "id": entry.get("provider_id"), "error": entry.get("error")}


# --------------------------------------------------------------------------
# Template — shared shell (brand-consistent) + specific renderers
# --------------------------------------------------------------------------
def _shell(*, title: str, preview: str, body_html: str) -> str:
    """Responsive email shell using tables + inline CSS (deliverability-safe)."""
    return f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:{_BRAND_PRIMARY}">
  <span style="display:none;visibility:hidden;opacity:0;color:transparent;height:0;width:0;max-height:0;max-width:0;overflow:hidden;">{preview}</span>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#f4f4f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
        <tr><td style="padding:24px 28px;border-bottom:1px solid #eeeeee;">
          <table width="100%"><tr>
            <td style="font-size:22px;font-weight:700;color:{_BRAND_PRIMARY};letter-spacing:-0.3px;">Cargo One</td>
            <td align="right" style="font-size:11px;color:{_BRAND_MUTED};text-transform:uppercase;letter-spacing:1px;">Delivered with care</td>
          </tr></table>
        </td></tr>
        <tr><td style="padding:28px;">{body_html}</td></tr>
        <tr><td style="padding:20px 28px;background:#fafafa;border-top:1px solid #eeeeee;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
          Cargo One · <a href="mailto:support@cargoone.co.uk" style="color:{_BRAND_MUTED};text-decoration:underline;">support@cargoone.co.uk</a><br>
          Need help? Reply to this email and we'll get right back to you.
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>"""


def render_deposit_receipt(*, name: str, booking_ref: str, amount: float,
                           pickup: str, dropoff: str, service_type: str,
                           balance_due: float | None,
                           fee_percent: float | None = None,
                           driver_charge: float | None = None) -> tuple[str, str, str]:
    is_recovery = (service_type == "breakdown_recovery")
    label = "Vehicle Recovery" if is_recovery else "Delivery"
    subject = f"Booking fee received — Cargo One booking {booking_ref[:8]}"

    # Session F — full price breakdown with the tier % that was applied.
    breakdown_html = ""
    if driver_charge is not None:
        fee_line = (f"Cargo One Booking Fee ({fee_percent:.0f}%)"
                     if fee_percent is not None else "Cargo One Booking Fee")
        breakdown_html = f"""
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
          <tr><td style="padding:14px 18px;">
            <table width="100%">
              <tr>
                <td style="font-size:13px;color:#374151;">Transport price</td>
                <td align="right" style="font-size:13px;color:#374151;">£{driver_charge:.2f}</td>
              </tr>
              <tr>
                <td style="font-size:13px;color:#374151;padding-top:4px;">{fee_line}</td>
                <td align="right" style="font-size:13px;color:#374151;padding-top:4px;">£{amount:.2f}</td>
              </tr>
              <tr><td colspan="2" style="border-top:1px solid #eeeeee;padding-top:8px;"></td></tr>
              <tr>
                <td style="font-size:13px;color:{_BRAND_MUTED};padding-top:4px;">Total booking value</td>
                <td align="right" style="font-size:14px;color:#374151;font-weight:600;padding-top:4px;">£{(driver_charge + amount):.2f}</td>
              </tr>
            </table>
          </td></tr>
        </table>
        """

    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
        Thanks — we've received your booking fee and your {label.lower()} is being dispatched.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:16px 18px;">
          <table width="100%"><tr>
            <td style="font-size:11px;color:{_BRAND_MUTED};letter-spacing:0.6px;text-transform:uppercase;">Booking</td>
            <td align="right" style="font-size:11px;color:{_BRAND_ACCENT};font-weight:700;text-transform:uppercase;letter-spacing:0.6px;">{label}</td>
          </tr></table>
          <p style="margin:6px 0 12px;font-family:monospace;font-size:13px;color:#374151;">{booking_ref}</p>
          <div style="border-top:1px solid #eeeeee;padding-top:12px;font-size:13px;color:#374151;">
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">From:</span> {pickup}</div>
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">To:</span> {dropoff}</div>
          </div>
        </td></tr>
      </table>
      {breakdown_html}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;">
        <tr>
          <td style="font-size:14px;color:{_BRAND_MUTED};">Booking fee paid now</td>
          <td align="right" style="font-size:20px;font-weight:700;color:{_BRAND_PRIMARY};">£{amount:.2f}</td>
        </tr>
        {f'<tr><td style="font-size:13px;color:{_BRAND_MUTED};padding-top:4px;">Pay driver on delivery</td><td align="right" style="font-size:14px;color:#374151;padding-top:4px;">£{balance_due:.2f}</td></tr>' if balance_due else ''}
      </table>
      <p style="margin:24px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        A driver will be assigned shortly. You'll receive another update the moment your driver is on the way.
      </p>
    """
    text_lines = [
        f"Booking fee received — booking {booking_ref[:8]}",
        "",
        f"Hi {name or 'there'},",
    ]
    if driver_charge is not None:
        text_lines += [
            f"Transport price: £{driver_charge:.2f}",
            (f"Cargo One Booking Fee ({fee_percent:.0f}%): £{amount:.2f}"
             if fee_percent is not None else f"Cargo One Booking Fee: £{amount:.2f}"),
            f"Total booking value: £{(driver_charge + amount):.2f}",
            "",
        ]
    text_lines += [
        f"Booking fee paid now: £{amount:.2f}",
    ]
    if balance_due:
        text_lines.append(f"Pay driver on delivery: £{balance_due:.2f}")
    text_lines += [
        f"From: {pickup}",
        f"To: {dropoff}",
        "",
        f"Booking ref: {booking_ref}",
        "",
        "Thanks,",
        "Cargo One",
    ]
    text = "\n".join(text_lines)
    html = _shell(title=subject, preview=f"Booking fee of £{amount:.2f} received", body_html=body)
    return subject, html, text


def render_password_reset(*, name: str, reset_url: str, expiry_minutes: int = 60) -> tuple[str, str, str]:
    subject = "Reset your Cargo One password"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
        We received a request to reset your Cargo One password. Click the button below to set a new one — the link expires in {expiry_minutes} minutes.
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
        <tr><td>
          <a href="{reset_url}" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">
            Reset my password
          </a>
        </td></tr>
      </table>
      <p style="margin:0 0 6px;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Or paste this link into your browser:
      </p>
      <p style="margin:0 0 20px;font-family:monospace;font-size:11px;color:#374151;word-break:break-all;">{reset_url}</p>
      <p style="margin:20px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        If you didn't ask to reset your password, you can safely ignore this email — your account is still secure.
      </p>
    """
    text = (f"Hi {name or 'there'},\n\n"
            f"Reset your Cargo One password by opening this link (expires in {expiry_minutes} minutes):\n{reset_url}\n\n"
            "If you didn't request this, you can safely ignore it.\n\nCargo One")
    html = _shell(title=subject, preview="Reset your Cargo One password", body_html=body)
    return subject, html, text


# --------------------------------------------------------------------------
# Public helpers — each corresponds to one template. Never raises.
# --------------------------------------------------------------------------
async def send_deposit_receipt(db, *, user: dict, booking: dict) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    subject, html, text = render_deposit_receipt(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        amount=float(booking.get("deposit_amount") or 0),
        pickup=(booking.get("job") or {}).get("pickup_town") or booking.get("pickup_town") or "Pickup",
        dropoff=(booking.get("job") or {}).get("dropoff_town") or booking.get("dropoff_town") or "Destination",
        service_type=booking.get("service_type") or "transport",
        balance_due=float(booking.get("balance_due") or 0) if booking.get("balance_due") else None,
        # Session F — surface the applied tier % on the receipt
        fee_percent=(float(booking["booking_fee_percent"])
                      if booking.get("booking_fee_percent") is not None else None),
        driver_charge=(float(booking["driver_charge"])
                        if booking.get("driver_charge") is not None else None),
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="deposit_receipt",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


async def send_password_reset(db, *, user: dict, reset_url: str, expiry_minutes: int = 60) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    subject, html, text = render_password_reset(
        name=user.get("name") or "",
        reset_url=reset_url,
        expiry_minutes=expiry_minutes,
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="password_reset",
                                user_id=user.get("id"))


# --------------------------------------------------------------------------
# Session E — Lifecycle emails.
# Each renderer keeps the exact same visual shell as the Deposit Receipt so
# every branded email reads as one system. All copy is intentionally short:
# customers don't scroll transactional email, they scan.
# --------------------------------------------------------------------------
def _support_line() -> str:
    return (f"<p style=\"margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};\">"
            "Questions? Reply to this email or write to "
            f"<a href=\"mailto:support@cargoone.co.uk\" style=\"color:{_BRAND_ACCENT};\">"
            "support@cargoone.co.uk</a>.</p>")


def render_welcome(*, name: str) -> tuple[str, str, str]:
    subject = "Welcome to Cargo One"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">
        Welcome aboard — Cargo One is the UK's straight-talking marketplace for
        deliveries and vehicle recovery. We connect you with vetted drivers,
        fair prices and a real support team.
      </p>
      <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#374151;">Here's what you can do next:</p>
      <ul style="margin:0 0 20px 18px;padding:0;font-size:14px;line-height:1.7;color:#374151;">
        <li>Post a delivery or a vehicle recovery request in under a minute.</li>
        <li>Compare instant fixed prices or open bidding from drivers.</li>
        <li>Track your driver live once your booking is confirmed.</li>
      </ul>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;">
        <tr><td>
          <a href="https://cargoone.co.uk/customer" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">
            Post your first booking
          </a>
        </td></tr>
      </table>
      {_support_line()}
    """
    text = (f"Hi {name or 'there'},\n\n"
            "Welcome to Cargo One — the UK's straight-talking marketplace for\n"
            "deliveries and vehicle recovery.\n\n"
            "Post your first booking: https://cargoone.co.uk/customer\n\n"
            "Questions? support@cargoone.co.uk\n\nCargo One")
    return subject, _shell(title=subject, preview="Welcome to Cargo One — let's get moving.", body_html=body), text


def render_driver_welcome(*, name: str) -> tuple[str, str, str]:
    """Dedicated welcome email for drivers — different CTA + onboarding steps."""
    subject = "Welcome to Cargo One — Driver Onboarding"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">
        Welcome to the Cargo One driver network. You've joined a community of
        professional drivers moving deliveries and recovery jobs across the UK.
        Before you can start accepting jobs, we need to verify a few things.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;margin:8px 0 16px;">
        <tr><td style="padding:16px 18px;">
          <p style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;color:{_BRAND_ACCENT};font-weight:700;">Get verified</p>
          <ol style="margin:0 0 0 18px;padding:0;font-size:14px;line-height:1.7;color:#374151;">
            <li>Upload your driving licence, insurance, vehicle registration and vehicle photos.</li>
            <li>Add a clear profile photo so customers can recognise you.</li>
            <li>Provide proof of address for verification.</li>
            <li>We approve drivers area by area as jobs come in, and we'll email you when your account is active.</li>
          </ol>
        </td></tr>
      </table>
      <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#374151;">Once approved, you'll be able to:</p>
      <ul style="margin:0 0 20px 18px;padding:0;font-size:14px;line-height:1.7;color:#374151;">
        <li>See nearby scheduled jobs and submit bids.</li>
        <li>Accept ASAP transport and vehicle recovery jobs in real time.</li>
        <li>Track earnings, manage your fleet, and communicate with customers directly.</li>
      </ul>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;">
        <tr><td>
          <a href="https://cargoone.co.uk/driver" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">
            Open Driver Portal
          </a>
        </td></tr>
      </table>
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Driver support: <a href="mailto:drivers@cargoone.co.uk" style="color:{_BRAND_ACCENT};">drivers@cargoone.co.uk</a>
        · General support: <a href="mailto:support@cargoone.co.uk" style="color:{_BRAND_ACCENT};">support@cargoone.co.uk</a>
      </p>
    """
    text = (f"Hi {name or 'there'},\n\n"
            "Welcome to Cargo One — the UK's driver network for deliveries and\n"
            "vehicle recovery.\n\n"
            "GET VERIFIED\n"
            "1. Upload your driving licence, insurance, vehicle registration and\n"
            "   vehicle photos.\n"
            "2. Add a clear profile photo.\n"
            "3. Provide proof of address.\n"
            "4. We approve drivers area by area as jobs come in, and we'll email you when your account is active.\n\n"
            "Open your Driver Portal: https://cargoone.co.uk/driver\n\n"
            "Driver support: drivers@cargoone.co.uk\n"
            "General support: support@cargoone.co.uk\n\n"
            "Cargo One")
    return subject, _shell(title=subject, preview="Welcome to Cargo One — let's get you verified and on the road.", body_html=body), text


def _booking_route_block(pickup: str, dropoff: str, service_type: str) -> str:
    label = "Vehicle Recovery" if service_type == "breakdown_recovery" else "Delivery"
    return f"""
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:16px 18px;">
          <table width="100%"><tr>
            <td style="font-size:11px;color:{_BRAND_MUTED};letter-spacing:0.6px;text-transform:uppercase;">Service</td>
            <td align="right" style="font-size:11px;color:{_BRAND_ACCENT};font-weight:700;text-transform:uppercase;letter-spacing:0.6px;">{label}</td>
          </tr></table>
          <div style="margin-top:8px;font-size:13px;color:#374151;">
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">From:</span> {pickup}</div>
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">To:</span> {dropoff}</div>
          </div>
        </td></tr>
      </table>
    """


def render_booking_confirmation(*, name: str, booking_ref: str,
                                 pickup: str, dropoff: str, service_type: str,
                                 pricing_type: str, total: float,
                                 deposit_paid: float, balance_due: float | None,
                                 vehicle_details: dict | None = None) -> tuple[str, str, str]:
    """Fires after deposit is finalised. Renders three intent-specific variants:
    Standard delivery, Marketplace (bidding), and Vehicle recovery.
    """
    is_recovery = service_type == "breakdown_recovery"
    is_marketplace = pricing_type == "bidding"
    if is_recovery:
        subject = f"Recovery booking confirmed — {booking_ref[:8]}"
        headline = "Your vehicle recovery is confirmed"
        blurb = ("A vetted recovery driver is being assigned. You'll get another "
                 "email as soon as they're on the way.")
    elif is_marketplace:
        subject = f"Marketplace booking confirmed — {booking_ref[:8]}"
        headline = "Your marketplace booking is confirmed"
        blurb = ("The driver you selected has been notified and is preparing your "
                 "pickup. You can chat with them from your booking screen.")
    else:
        subject = f"Booking confirmed — {booking_ref[:8]}"
        headline = "Your delivery is confirmed"
        blurb = ("Your driver is being scheduled. Track them live from your "
                 "Cargo One dashboard once they're on the move.")

    vehicle_block = ""
    if is_recovery and vehicle_details:
        rows = []
        if vehicle_details.get("make") or vehicle_details.get("model"):
            rows.append(f"<div style='padding:3px 0;'><span style='color:{_BRAND_MUTED};'>Vehicle:</span> "
                        f"{vehicle_details.get('make','')} {vehicle_details.get('model','')}".strip() + "</div>")
        if vehicle_details.get("registration"):
            rows.append(f"<div style='padding:3px 0;'><span style='color:{_BRAND_MUTED};'>Reg:</span> "
                        f"{vehicle_details['registration']}</div>")
        cond = vehicle_details.get("condition")
        if cond and cond != "unknown":
            rows.append(f"<div style='padding:3px 0;'><span style='color:{_BRAND_MUTED};'>Condition:</span> "
                        f"{str(cond).replace('_',' ')}</div>")
        if rows:
            vehicle_block = ("<div style='margin-top:14px;padding:12px 14px;background:#FFF7ED;"
                             "border:1px solid #FED7AA;border-radius:8px;font-size:13px;color:#7C2D12;'>"
                             "<div style='font-weight:700;margin-bottom:4px;font-size:12px;text-transform:uppercase;letter-spacing:0.6px;'>Recovery vehicle</div>"
                             + "".join(rows) + "</div>")

    balance_row = ""
    if balance_due:
        balance_row = (f"<tr><td style='font-size:13px;color:{_BRAND_MUTED};padding-top:6px;'>Pay driver on delivery</td>"
                       f"<td align='right' style='font-size:14px;color:#374151;padding-top:6px;'>£{balance_due:.2f}</td></tr>")
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">{headline}</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">Hi {name or 'there'} — {blurb}</p>
      {_booking_route_block(pickup, dropoff, service_type)}
      {vehicle_block}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:16px;">
        <tr>
          <td style="font-size:11px;color:{_BRAND_MUTED};letter-spacing:0.6px;text-transform:uppercase;">Booking ref</td>
          <td align="right" style="font-family:monospace;font-size:12px;color:#374151;">{booking_ref}</td>
        </tr>
        <tr>
          <td style="font-size:14px;color:{_BRAND_MUTED};padding-top:10px;">Booking fee paid</td>
          <td align="right" style="font-size:18px;font-weight:700;color:{_BRAND_PRIMARY};padding-top:10px;">£{deposit_paid:.2f}</td>
        </tr>
        {balance_row}
        <tr>
          <td style="font-size:12px;color:{_BRAND_MUTED};padding-top:8px;">Total booking price</td>
          <td align="right" style="font-size:13px;color:#374151;padding-top:8px;">£{total:.2f}</td>
        </tr>
      </table>
      {_support_line()}
    """
    text = (f"{headline}\n\nHi {name or 'there'},\n{blurb}\n\n"
            f"From: {pickup}\nTo: {dropoff}\n"
            f"Booking ref: {booking_ref}\n"
            f"Booking fee paid: £{deposit_paid:.2f}\n"
            + (f"Balance on completion: £{balance_due:.2f}\n" if balance_due else "")
            + f"Total: £{total:.2f}\n\nCargo One")
    return subject, _shell(title=subject, preview=f"{headline} — ref {booking_ref[:8]}", body_html=body), text


def render_driver_assigned(*, name: str, booking_ref: str, pickup: str, dropoff: str,
                            driver_name: str, driver_rating: float, driver_phone: str | None,
                            vehicle_label: str | None) -> tuple[str, str, str]:
    subject = f"Your driver is assigned — {booking_ref[:8]}"
    driver_bits = f"<div style='padding:3px 0;'><span style='color:{_BRAND_MUTED};'>Driver:</span> {driver_name} · ⭐ {driver_rating:.1f}</div>"
    if vehicle_label:
        driver_bits += f"<div style='padding:3px 0;'><span style='color:{_BRAND_MUTED};'>Vehicle:</span> {vehicle_label}</div>"
    if driver_phone:
        driver_bits += f"<div style='padding:3px 0;'><span style='color:{_BRAND_MUTED};'>Contact via app once en route</span></div>"
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">Your driver is on the way</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'} — {driver_name} has accepted your booking and is en route.
      </p>
      <div style="padding:14px 16px;background:#F0FDF4;border:1px solid #BBF7D0;border-radius:10px;font-size:13px;color:#065F46;">
        {driver_bits}
      </div>
      {_booking_route_block(pickup, dropoff, "transport")}
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};">
        Booking ref: <span style="font-family:monospace;">{booking_ref}</span>
      </p>
      {_support_line()}
    """
    text = (f"Your driver is on the way\n\nHi {name or 'there'},\n"
            f"{driver_name} (rating {driver_rating:.1f}) has accepted your booking.\n"
            + (f"Vehicle: {vehicle_label}\n" if vehicle_label else "")
            + f"From: {pickup}\nTo: {dropoff}\nRef: {booking_ref}\n\nCargo One")
    return subject, _shell(title=subject, preview=f"{driver_name} is on the way", body_html=body), text


def render_booking_completed(*, name: str, booking_ref: str, pickup: str, dropoff: str,
                              driver_name: str, total: float) -> tuple[str, str, str]:
    subject = f"Delivery completed — {booking_ref[:8]}"
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">Delivery completed ✅</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'} — your booking with {driver_name} has been marked complete. Thanks for choosing Cargo One.
      </p>
      {_booking_route_block(pickup, dropoff, "transport")}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:14px;">
        <tr>
          <td style="font-size:14px;color:{_BRAND_MUTED};">Total paid</td>
          <td align="right" style="font-size:18px;font-weight:700;color:{_BRAND_PRIMARY};">£{total:.2f}</td>
        </tr>
      </table>
      <p style="margin:20px 0 0;font-size:14px;color:#374151;">
        We'd love your feedback — hit the button below to leave a quick rating for {driver_name}.
      </p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:14px 0;">
        <tr><td>
          <a href="https://cargoone.co.uk/customer/bookings" style="display:inline-block;padding:12px 22px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:13px;">
            Leave a review
          </a>
        </td></tr>
      </table>
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};">
        Booking ref: <span style="font-family:monospace;">{booking_ref}</span>
      </p>
      {_support_line()}
    """
    text = (f"Delivery completed\n\nHi {name or 'there'},\nYour booking with "
            f"{driver_name} is complete.\nFrom: {pickup}\nTo: {dropoff}\n"
            f"Total: £{total:.2f}\nRef: {booking_ref}\n\nCargo One")
    return subject, _shell(title=subject, preview=f"Delivery completed — £{total:.2f}", body_html=body), text


def render_booking_cancelled(*, name: str, booking_ref: str, pickup: str, dropoff: str,
                              reason: str | None, refund_pending: bool) -> tuple[str, str, str]:
    subject = f"Booking cancelled — {booking_ref[:8]}"
    reason_line = ""
    if reason:
        reason_line = (f"<p style='margin:0 0 12px;font-size:13px;color:#374151;'>"
                       f"<span style='color:{_BRAND_MUTED};'>Reason:</span> {reason}</p>")
    refund_line = (
        "<p style='margin:0 0 12px;font-size:13px;color:#374151;'>"
        "A refund is being processed and should appear on your card within 5–10 business days.</p>"
        if refund_pending else ""
    )
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">Booking cancelled</p>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'} — your booking has been cancelled.
      </p>
      {reason_line}
      {refund_line}
      {_booking_route_block(pickup, dropoff, "transport")}
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};">
        Booking ref: <span style="font-family:monospace;">{booking_ref}</span>
      </p>
      {_support_line()}
    """
    text = (f"Booking cancelled\n\nHi {name or 'there'},\nYour booking has been cancelled.\n"
            + (f"Reason: {reason}\n" if reason else "")
            + ("A refund is being processed and should appear on your card within 5-10 days.\n"
               if refund_pending else "")
            + f"Ref: {booking_ref}\n\nCargo One")
    return subject, _shell(title=subject, preview="Your Cargo One booking has been cancelled", body_html=body), text


def render_refund_confirmation(*, name: str, booking_ref: str, amount: float,
                                pickup: str, dropoff: str) -> tuple[str, str, str]:
    subject = f"Refund issued — £{amount:.2f} — {booking_ref[:8]}"
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">Refund on the way</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'} — we've issued a refund of <strong>£{amount:.2f}</strong> to your original payment card. It usually appears within 5–10 business days.
      </p>
      {_booking_route_block(pickup, dropoff, "transport")}
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};">
        Booking ref: <span style="font-family:monospace;">{booking_ref}</span>
      </p>
      {_support_line()}
    """
    text = (f"Refund on the way\n\nHi {name or 'there'},\nWe've refunded £{amount:.2f} "
            f"to your original card. Please allow 5-10 business days.\n"
            f"Ref: {booking_ref}\n\nCargo One")
    return subject, _shell(title=subject, preview=f"£{amount:.2f} refunded to your card", body_html=body), text


# --------------------------------------------------------------------------
# Public helpers for the new templates (never raise).
# --------------------------------------------------------------------------
async def send_welcome(db, *, user: dict) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    # Drivers get a dedicated welcome template with onboarding steps + Driver
    # portal CTA. Customers keep the existing consumer-facing template.
    if (user.get("role") or "").lower() == "driver":
        subject, html, text = render_driver_welcome(name=user.get("name") or "")
        template = "driver_welcome"
    else:
        subject, html, text = render_welcome(name=user.get("name") or "")
        template = "welcome"
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template=template, user_id=user.get("id"))


def render_verification_code(*, name: str, code: str, link: str) -> tuple[str, str, str]:
    subject = "Your CargoOne code"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">
        Enter this code to confirm your email address. It expires in 15 minutes.
      </p>
      <p style="margin:0 0 20px;font-size:32px;font-weight:700;letter-spacing:8px;color:#111111;">{code}</p>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#374151;">Or tap the button (valid for 24 hours):</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px;">
        <tr><td>
          <a href="{link}" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">
            Verify my email
          </a>
        </td></tr>
      </table>
      <p style="margin:0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        If you didn't create a CargoOne account, you can ignore this email.
      </p>
      {_support_line()}
    """
    text = (f"Hi {name or 'there'},\n\nYour CargoOne code is {code} (expires in 15 minutes).\n\n"
            f"Or verify with this link (valid 24 hours):\n{link}\n\n"
            "If you didn't create a CargoOne account, ignore this email.\n\nCargo One")
    return subject, _shell(title=subject, preview=f"Your code is {code}", body_html=body), text


async def send_verification_code(db, *, user: dict, code: str, link: str) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    subject, html, text = render_verification_code(name=user.get("name") or "", code=code, link=link)
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="verification_code", user_id=user.get("id"))


def _job_bits(booking: dict) -> dict:
    j = booking.get("job") or {}
    return {
        "pickup": j.get("pickup_town") or booking.get("pickup_town") or "Pickup",
        "dropoff": j.get("dropoff_town") or booking.get("dropoff_town") or "Destination",
        "service_type": j.get("service_type") or booking.get("service_type") or "transport",
        "pricing_type": j.get("pricing_type") or "fixed",
        "vehicle_details": j.get("vehicle_details") or booking.get("vehicle_details"),
    }


async def send_booking_confirmation(db, *, user: dict, booking: dict) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_booking_confirmation(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        service_type=jb["service_type"], pricing_type=jb["pricing_type"],
        total=float(booking.get("total_price") or 0),
        deposit_paid=float(booking.get("deposit_amount") or booking.get("booking_fee") or 0),
        balance_due=float(booking.get("balance_due") or booking.get("driver_charge") or 0) or None,
        vehicle_details=jb["vehicle_details"],
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="booking_confirmation",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


async def send_driver_assigned(db, *, user: dict, booking: dict, driver: dict) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_driver_assigned(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        driver_name=driver.get("name") or "Your driver",
        driver_rating=float(driver.get("rating") or 5.0),
        driver_phone=driver.get("phone"),
        vehicle_label=(driver.get("vehicle") or {}).get("label")
                       if isinstance(driver.get("vehicle"), dict) else None,
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="driver_assigned",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


async def send_booking_completed(db, *, user: dict, booking: dict, driver: dict) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_booking_completed(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        driver_name=driver.get("name") or "your driver",
        total=float(booking.get("total_price") or 0),
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="booking_completed",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


async def send_booking_cancelled(db, *, user: dict, booking: dict,
                                  reason: str | None = None,
                                  refund_pending: bool = False) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_booking_cancelled(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        reason=reason, refund_pending=refund_pending,
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="booking_cancelled",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


async def send_refund_confirmation(db, *, user: dict, booking: dict, amount: float) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_refund_confirmation(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        amount=amount,
        pickup=jb["pickup"], dropoff=jb["dropoff"],
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="refund_confirmation",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


# --------------------------------------------------------------------------
# R53 — driver_approved (admin marks driver "active" and documents verified).
# --------------------------------------------------------------------------
def render_driver_approved(*, name: str) -> tuple[str, str, str]:
    subject = "You're approved — start accepting Cargo One jobs"
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">You're approved</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'}, great news — your driver account has been
        verified and approved by our operations team. You can now accept
        Cargo One jobs across the UK.
      </p>
      <p style="margin:0 0 8px;font-size:14px;line-height:1.6;color:#374151;">Here's what to do next:</p>
      <ul style="margin:0 0 20px 18px;padding:0;font-size:14px;line-height:1.7;color:#374151;">
        <li>Open the Driver Portal to see live ASAP and scheduled jobs near you.</li>
        <li>Turn on notifications so you never miss a nearby offer.</li>
        <li>Keep your vehicle and documents current — we re-check periodically.</li>
      </ul>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;">
        <tr><td>
          <a href="https://cargoone.co.uk/driver" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">
            Open Driver Portal
          </a>
        </td></tr>
      </table>
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Driver support: <a href="mailto:drivers@cargoone.co.uk" style="color:{_BRAND_ACCENT};">drivers@cargoone.co.uk</a>
      </p>
    """
    text = (f"Hi {name or 'there'},\n\n"
            "Great news — your Cargo One driver account has been approved.\n"
            "You can now accept ASAP and scheduled jobs.\n\n"
            "Open the Driver Portal: https://cargoone.co.uk/driver\n\n"
            "Driver support: drivers@cargoone.co.uk\n\nCargo One")
    return subject, _shell(title=subject, preview="You're approved — start accepting Cargo One jobs.", body_html=body), text


async def send_driver_approved(db, *, user: dict) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    subject, html, text = render_driver_approved(name=user.get("name") or "")
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="driver_approved",
                                user_id=user.get("id"))


# --------------------------------------------------------------------------
# R53 — driver_cancellation_notice (customer cancelled AFTER the assigned
# driver accepted the job — driver needs to know the job has been pulled).
# --------------------------------------------------------------------------
def render_driver_cancellation_notice(*, name: str, booking_ref: str,
                                       pickup: str, dropoff: str,
                                       cancellation_fee: float,
                                       refund_amount: float) -> tuple[str, str, str]:
    subject = f"Job cancelled by customer — {booking_ref[:8]}"
    fee_note = (
        f"<p style='margin:12px 0 0;font-size:13px;color:#374151;line-height:1.6;'>"
        f"A cancellation fee of <strong>£{cancellation_fee:.2f}</strong> was retained "
        f"from the customer's booking fee under Cargo One's cancellation policy "
        f"(refund issued: £{refund_amount:.2f}). Your driver payout for post-acceptance "
        f"cancellations follows the same policy — check your Driver Portal for details.</p>"
    ) if cancellation_fee > 0 else ""
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">Job cancelled by customer</p>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'} — the customer has cancelled the job you accepted.
        You do not need to travel to the pickup any more.
      </p>
      {_booking_route_block(pickup, dropoff, "transport")}
      {fee_note}
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};">
        Booking ref: <span style="font-family:monospace;">{booking_ref}</span>
      </p>
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Driver support: <a href="mailto:drivers@cargoone.co.uk" style="color:{_BRAND_ACCENT};">drivers@cargoone.co.uk</a>
      </p>
    """
    text = (f"Hi {name or 'there'},\n\n"
            f"The customer has cancelled the job you accepted (booking {booking_ref}).\n"
            f"You do not need to travel to the pickup any more.\n"
            + (f"Cancellation fee retained from customer's booking fee: £{cancellation_fee:.2f}\n"
               f"Refund issued to customer: £{refund_amount:.2f}\n"
               if cancellation_fee > 0 else "")
            + "\nDriver support: drivers@cargoone.co.uk\n\nCargo One")
    return subject, _shell(title=subject, preview="A customer cancelled your accepted Cargo One job.", body_html=body), text


async def send_driver_cancellation_notice(db, *, driver: dict, booking: dict,
                                           cancellation_fee: float,
                                           refund_amount: float) -> dict:
    to = driver.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_driver_cancellation_notice(
        name=driver.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        cancellation_fee=float(cancellation_fee or 0),
        refund_amount=float(refund_amount or 0),
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="driver_cancellation_notice",
                                booking_id=booking.get("id"),
                                user_id=driver.get("id"))



# ---------------------------------------------------------------------------
# Round 3 — Messaging & bidding email templates
# ---------------------------------------------------------------------------

_APP_ORIGIN = os.environ.get("APP_ORIGIN") or "https://cargoone.co.uk"


def _clip(text: str, max_len: int = 200) -> str:
    text = (text or "").strip()
    if len(text) <= max_len:
        return text
    return text[: max_len - 1].rstrip() + "\u2026"


def render_new_message(
    *,
    recipient_name: str,
    sender_name: str,
    booking_ref: str,
    preview: str,
    reply_url: str,
    unread_count: int,
) -> tuple[str, str, str]:
    """Branded conversation-notification email. Preview is soft-clipped at 200
    chars so leaked essays from a chatty driver don't blow up the inbox.
    """
    clipped = _clip(preview, 200)
    unread_line = ""
    if unread_count > 1:
        unread_line = (
            f"<p style=\"margin:0 0 12px;font-size:13px;color:{_BRAND_MUTED};\">"
            f"You have <strong>{unread_count} unread messages</strong> on this booking."
            f"</p>"
        )
    subject = f"{sender_name} sent you a message — Cargo One booking {booking_ref[:8]}"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {recipient_name or 'there'},</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
        <strong>{sender_name}</strong> just sent you a message on your Cargo One booking.
      </p>
      {unread_line}
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-left:4px solid {_BRAND_ACCENT};border-radius:10px;">
        <tr><td style="padding:16px 18px;">
          <p style="margin:0 0 8px;font-size:11px;color:{_BRAND_MUTED};text-transform:uppercase;letter-spacing:0.6px;">
            {sender_name} · Booking {booking_ref[:8]}
          </p>
          <p style="margin:0;font-size:14px;color:#111111;line-height:1.55;white-space:pre-wrap;">{clipped}</p>
        </td></tr>
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;">
        <tr><td align="center">
          <a href="{reply_url}" style="display:inline-block;background:{_BRAND_ACCENT};color:#ffffff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px;text-decoration:none;">View &amp; Reply</a>
        </td></tr>
      </table>
      <p style="margin:22px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        You'll only get one email every few minutes even if the conversation is busy. Open the chat to see the full history.
      </p>
    """
    text = "\n".join([
        f"{sender_name} sent you a message on Cargo One (booking {booking_ref[:8]})",
        "",
        f"Hi {recipient_name or 'there'},",
        "",
        f"> {clipped}",
        "",
        (f"You have {unread_count} unread messages on this booking." if unread_count > 1 else ""),
        f"View & Reply: {reply_url}",
        "",
        "— Cargo One",
    ])
    text = "\n".join([ln for ln in text.split("\n") if ln or ln == ""])  # keep blank lines
    html = _shell(title=subject, preview=clipped or "New Cargo One message", body_html=body)
    return subject, html, text


def render_new_bid(
    *,
    customer_name: str,
    driver_name: str,
    job_title: str,
    amount: float,
    eta_hours: float | None,
    driver_rating: float,
    verified_driver: bool,
    review_url: str,
    review_count: int = 0,
    booking_fee: float | None = None,
) -> tuple[str, str, str]:
    """Emailed to the customer whenever a driver bids on their job."""
    subject = (f"New offer: £{amount + booking_fee:.2f} total from {driver_name} — Cargo One"
               if booking_fee is not None else f"New offer: £{amount:.2f} from {driver_name} — Cargo One")
    rating_line = (
        f"★ {float(driver_rating):.1f} ({review_count} review{'' if review_count == 1 else 's'})"
        if review_count > 0 else "New driver"
    )
    fee_rows = ""
    if booking_fee is not None:
        fee_rows = (
            f"<tr><td style=\"font-size:13px;color:{_BRAND_MUTED};padding-top:4px;\">Booking fee (paid by card when you accept)</td>"
            f"<td align=\"right\" style=\"font-size:13px;color:#374151;padding-top:4px;\">£{booking_fee:.2f}</td></tr>"
            f"<tr><td style=\"font-size:14px;font-weight:700;color:#111111;padding-top:8px;\">Total</td>"
            f"<td align=\"right\" style=\"font-size:16px;font-weight:700;color:#111111;padding-top:8px;\">£{amount + booking_fee:.2f}</td></tr>"
        )
    badge = ""
    if verified_driver:
        badge = (
            f"<span style=\"display:inline-block;background:#DCFCE7;color:#166534;"
            f"font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px;"
            f"letter-spacing:0.4px;text-transform:uppercase;\">Document-checked</span>"
        )
    eta_line = ""
    if eta_hours is not None:
        eta_line = (
            f"<tr><td style=\"font-size:13px;color:{_BRAND_MUTED};padding-top:4px;\">Estimated pickup</td>"
            f"<td align=\"right\" style=\"font-size:13px;color:#374151;padding-top:4px;\">"
            f"{'{:.1f}'.format(float(eta_hours))} h</td></tr>"
        )
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {customer_name or 'there'},</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
        A driver has sent you an offer for your job <strong>{job_title}</strong>.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:16px 18px;">
          <table width="100%"><tr>
            <td style="font-size:14px;font-weight:600;color:#111111;">{driver_name} {badge}</td>
            <td align="right" style="font-size:12px;color:{_BRAND_MUTED};">{rating_line}</td>
          </tr></table>
          <table width="100%" style="margin-top:12px;">
            <tr>
              <td style="font-size:13px;color:{_BRAND_MUTED};">Driver's price (paid to the driver on delivery)</td>
              <td align="right" style="font-size:20px;font-weight:700;color:{_BRAND_PRIMARY};">£{amount:.2f}</td>
            </tr>
            {fee_rows}
            {eta_line}
          </table>
        </td></tr>
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;">
        <tr><td align="center">
          <a href="{review_url}" style="display:inline-block;background:{_BRAND_ACCENT};color:#ffffff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px;text-decoration:none;">View this offer</a>
        </td></tr>
      </table>
      <p style="margin:22px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Compare your offers and accept the one that suits you best. Your booking is confirmed when you pay the booking fee.
      </p>
    """
    text = "\n".join([
        (f"New offer: £{amount + booking_fee:.2f} total from {driver_name}" if booking_fee is not None
         else f"New offer: £{amount:.2f} from {driver_name}"),
        "",
        f"Hi {customer_name or 'there'},",
        "",
        f"Job: {job_title}",
        f"Driver: {driver_name}  {rating_line}"
        + ("  [Document-checked]" if verified_driver else ""),
        f"Driver's price (paid to the driver on delivery): £{amount:.2f}",
        (f"Booking fee (paid by card when you accept): £{booking_fee:.2f}" if booking_fee is not None else ""),
        (f"Total: £{amount + booking_fee:.2f}" if booking_fee is not None else ""),
        (f"Estimated pickup: {float(eta_hours):.1f} h" if eta_hours is not None else ""),
        "",
        "Your booking is confirmed when you pay the booking fee.",
        f"View this offer: {review_url}",
        "",
        "— Cargo One",
    ])
    html = _shell(title=subject, preview=(f"£{amount + booking_fee:.2f} total from {driver_name}" if booking_fee is not None
                                          else f"£{amount:.2f} from {driver_name}"), body_html=body)
    # Offer email only: fit phone screens so the prices on the right are not cut off.
    html = html.replace('width="600" style="max-width:600px;', 'width="600" style="width:100%;max-width:600px;', 1)
    return subject, html, text


async def send_new_message_email(
    db,
    *,
    recipient: dict,
    sender: dict,
    booking: dict,
    preview_text: str,
    unread_count: int,
    role_hint: str = "customer",
) -> dict:
    """Sends a new-message notification IF the 5-minute per-conversation
    throttle allows it. The caller is responsible for the "recipient is
    actively viewing" check (see `is_conversation_active`).
    """
    to = recipient.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}

    booking_id = booking.get("id") or ""
    recipient_id = recipient.get("id") or ""

    # Throttle — one email per {recipient, conversation} per 5 min.
    THROTTLE_SECONDS = 300
    now = datetime.now(timezone.utc)
    state = await db.conversation_email_state.find_one(
        {"user_id": recipient_id, "booking_id": booking_id}
    )
    if state and state.get("last_sent_at"):
        try:
            last = datetime.fromisoformat(state["last_sent_at"])
        except Exception:
            last = None
        if last and (now - last).total_seconds() < THROTTLE_SECONDS:
            return {"status": "skipped", "reason": "throttled"}

    # Choose the correct portal path based on the recipient role — customer
    # opens /customer/booking/<id>, driver opens /driver/booking/<id>.
    portal = "customer" if role_hint == "customer" else "driver"
    reply_url = f"{_APP_ORIGIN}/{portal}/booking/{booking_id}#chat"

    subject, html, text = render_new_message(
        recipient_name=recipient.get("name") or "",
        sender_name=sender.get("name") or "Your Cargo One contact",
        booking_ref=booking_id,
        preview=preview_text,
        reply_url=reply_url,
        unread_count=int(unread_count or 1),
    )
    result = await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="new_message", booking_id=booking_id, user_id=recipient_id,
    )
    # Record last-send timestamp for the throttle regardless of Resend
    # outcome — if the send failed we still don't want to hammer them.
    await db.conversation_email_state.update_one(
        {"user_id": recipient_id, "booking_id": booking_id},
        {"$set": {"last_sent_at": now.isoformat(), "updated_at": now.isoformat()}},
        upsert=True,
    )
    return result


async def send_new_bid_email(
    db, *, customer: dict, driver: dict, job: dict, bid: dict, verified_driver: bool = False,
    booking_fee: float | None = None,
) -> dict:
    to = customer.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    review_url = f"{_APP_ORIGIN}/customer/job/{job.get('id') or ''}"
    subject, html, text = render_new_bid(
        customer_name=customer.get("name") or "",
        driver_name=driver.get("name") or "A driver",
        job_title=job.get("title") or "your job",
        amount=float(bid.get("amount") or 0),
        eta_hours=bid.get("eta_hours"),
        driver_rating=float(driver.get("rating") or 5.0),
        verified_driver=bool(verified_driver),
        review_url=review_url,
        review_count=int(driver.get("review_count") or 0),
        booking_fee=booking_fee,
    )
    return await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="new_bid", booking_id=None,
        user_id=customer.get("id"),
    )


async def is_conversation_active(db, *, user_id: str, booking_id: str,
                                     window_seconds: int = 45) -> bool:
    """Returns True if the user has heartbeated presence on this conversation
    within `window_seconds`. Called immediately before we decide whether to
    email them about a new message.
    """
    state = await db.conversation_presence.find_one(
        {"user_id": user_id, "booking_id": booking_id}
    )
    if not state:
        return False
    ts = state.get("last_seen_at")
    if not ts:
        return False
    try:
        last = datetime.fromisoformat(ts)
    except Exception:
        return False
    return (datetime.now(timezone.utc) - last).total_seconds() < window_seconds


# ---------------------------------------------------------------------------
# Round 7 — Driver booking-accepted email
# ---------------------------------------------------------------------------

def render_driver_booking_accepted(
    *,
    driver_name: str,
    booking_ref: str,
    customer_name: str,
    customer_phone: str,
    pickup: str,
    dropoff: str,
    suitable_vehicle: str,
    transport_item: str,
    amount_to_collect: float,
    booking_url: str,
    start_trip_url: str,
) -> tuple[str, str, str]:
    """Confirmation email sent to the driver once they've claimed / been
    assigned to a booking. Bundles every field they need to start the job
    without opening the app first."""
    subject = f"You accepted a Cargo One job — booking {booking_ref[:8]}"
    call_line = (
        f'<a href="tel:{customer_phone}" '
        f'style="color:{_BRAND_ACCENT};font-weight:600;text-decoration:none;">'
        f"{customer_phone}</a>"
        if customer_phone else "—"
    )
    amount_line = f"£{float(amount_to_collect):.2f}" if amount_to_collect else "—"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {driver_name or 'there'},</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
        You've accepted booking <strong>{booking_ref[:8]}</strong>. Here's
        everything you need to run the job:
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:14px 16px;">
          <table width="100%" style="font-size:13px;color:#374151;">
            <tr><td style="width:42%;color:{_BRAND_MUTED};padding:6px 0;">Customer</td>
                <td style="color:#111111;font-weight:600;padding:6px 0;">{customer_name or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Phone</td>
                <td style="padding:6px 0;">{call_line}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Pickup</td>
                <td style="color:#111111;padding:6px 0;">{pickup or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Drop-off</td>
                <td style="color:#111111;padding:6px 0;">{dropoff or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Suitable vehicle</td>
                <td style="color:#111111;padding:6px 0;">{suitable_vehicle or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Transport item</td>
                <td style="color:#111111;padding:6px 0;">{transport_item or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Amount to collect</td>
                <td style="color:#111111;font-weight:700;padding:6px 0;">{amount_line}</td></tr>
          </table>
        </td></tr>
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;">
        <tr>
          <td align="center" style="padding-right:6px;">
            <a href="{start_trip_url}" style="display:inline-block;background:{_BRAND_ACCENT};color:#ffffff;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px;text-decoration:none;">Start trip</a>
          </td>
          <td align="center" style="padding-left:6px;">
            <a href="{booking_url}" style="display:inline-block;background:#ffffff;color:{_BRAND_PRIMARY};border:1px solid {_BRAND_PRIMARY};font-weight:700;font-size:14px;padding:11px 22px;border-radius:999px;text-decoration:none;">Open booking</a>
          </td>
        </tr>
      </table>
      <p style="margin:22px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Drive safe — you've got this. Message the customer from inside the
        app if anything comes up.
      </p>
    """
    text = "\n".join([
        f"You accepted a Cargo One job — booking {booking_ref[:8]}",
        "",
        f"Customer:  {customer_name or '—'}  ({customer_phone or 'no phone'})",
        f"Pickup:    {pickup or '—'}",
        f"Drop-off:  {dropoff or '—'}",
        f"Vehicle:   {suitable_vehicle or '—'}",
        f"Item:      {transport_item or '—'}",
        f"Collect:   {amount_line}",
        "",
        f"Start trip:   {start_trip_url}",
        f"Open booking: {booking_url}",
        "",
        "— Cargo One",
    ])
    html = _shell(title=subject,
                  preview=f"{customer_name or 'A customer'} · {pickup} → {dropoff}",
                  body_html=body)
    return subject, html, text


async def send_driver_booking_accepted_email(
    db, *, driver: dict, customer: dict, booking: dict, job: dict,
) -> dict:
    to = driver.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    booking_id = booking.get("id") or ""
    booking_url = f"{_APP_ORIGIN}/driver/booking/{booking_id}"
    start_trip_url = f"{_APP_ORIGIN}/driver/booking/{booking_id}?tab=trip"
    transport_item = (
        (job.get("transport_category") or "").replace("_", " ").strip()
        or (job.get("category") or "").replace("_", " ").strip()
    )
    subject, html, text = render_driver_booking_accepted(
        driver_name=driver.get("name") or "",
        booking_ref=booking_id,
        customer_name=customer.get("name") or "",
        customer_phone=customer.get("phone") or "",
        pickup=(job.get("pickup_address") or job.get("pickup_town") or ""),
        dropoff=(job.get("dropoff_address") or job.get("dropoff_town") or ""),
        suitable_vehicle=(job.get("recommended_vehicle") or job.get("vehicle_label") or ""),
        transport_item=transport_item,
        amount_to_collect=float(booking.get("driver_charge") or 0),
        booking_url=booking_url,
        start_trip_url=start_trip_url,
    )
    return await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="driver_booking_accepted",
        booking_id=booking_id, user_id=driver.get("id"),
    )



# ---------------------------------------------------------------------------
# Round 10 — Fixed-price accept notification (customer)
# ---------------------------------------------------------------------------

def render_customer_driver_accepted(
    *,
    customer_name: str,
    driver_name: str,
    job_title: str,
    pickup: str,
    dropoff: str,
    accepted_price: float,
    pay_deposit_url: str,
) -> tuple[str, str, str]:
    """Customer email: a driver accepted a fixed-price job — pay to confirm."""
    subject = f"Driver accepted your job — pay the booking fee to confirm"
    amount_line = f"£{float(accepted_price):.2f}" if accepted_price else "—"
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {customer_name or 'there'},</p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.6;color:#374151;">
        Great news — <strong>{driver_name or 'a Cargo One driver'}</strong> has
        accepted your job <strong>{job_title or ''}</strong>. To lock the
        booking in and share collection details, please pay the booking fee now.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:14px 16px;">
          <table width="100%" style="font-size:13px;color:#374151;">
            <tr><td style="width:42%;color:{_BRAND_MUTED};padding:6px 0;">Driver</td>
                <td style="color:#111111;font-weight:600;padding:6px 0;">{driver_name or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Pickup</td>
                <td style="color:#111111;padding:6px 0;">{pickup or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Drop-off</td>
                <td style="color:#111111;padding:6px 0;">{dropoff or '—'}</td></tr>
            <tr><td style="color:{_BRAND_MUTED};padding:6px 0;">Accepted price</td>
                <td style="color:#111111;font-weight:700;padding:6px 0;">{amount_line}</td></tr>
          </table>
        </td></tr>
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;"><tr><td align="center">
        <a href="{pay_deposit_url}" style="display:inline-block;background:{_BRAND_ACCENT};color:#ffffff;font-weight:700;font-size:14px;padding:12px 24px;border-radius:999px;text-decoration:none;">Pay booking fee & confirm</a>
      </td></tr></table>
      <p style="margin:22px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Your driver is on standby. The booking is held for you — pay the
        booking fee now to release collection details.
      </p>
    """
    text = "\n".join([
        subject, "",
        f"Driver:  {driver_name or '—'}",
        f"Job:     {job_title or '—'}",
        f"Pickup:  {pickup or '—'}",
        f"Drop-off:{dropoff or '—'}",
        f"Price:   {amount_line}", "",
        f"Pay & confirm: {pay_deposit_url}",
        "", "— Cargo One",
    ])
    html = _shell(title=subject,
                  preview=f"{driver_name or 'A driver'} accepted your Cargo One job",
                  body_html=body)
    return subject, html, text


async def send_customer_driver_accepted_email(
    db, *, customer: dict, driver: dict, job: dict,
) -> dict:
    to = customer.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    job_id = job.get("id") or ""
    pay_deposit_url = f"{_APP_ORIGIN}/customer/job/{job_id}"
    subject, html, text = render_customer_driver_accepted(
        customer_name=customer.get("name") or "",
        driver_name=driver.get("name") or "",
        job_title=job.get("title") or "",
        pickup=(job.get("pickup_town") or job.get("pickup_address") or ""),
        dropoff=(job.get("dropoff_town") or job.get("dropoff_address") or ""),
        accepted_price=float(job.get("accepted_price") or job.get("fixed_price") or 0),
        pay_deposit_url=pay_deposit_url,
    )
    return await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="customer_driver_accepted",
        user_id=customer.get("id"),
    )


# ---------------------------------------------------------------------------
# Round 10 — Admin reply-to-contact-message (server-side, from admin@)
# ---------------------------------------------------------------------------

async def send_admin_contact_reply(
    db, *, to: str, name: str | None, subject: str, body_text: str,
    original_subject: str | None = None, original_message: str | None = None,
    admin_name: str | None = None,
) -> dict:
    """Admin-desk reply routed through Resend so it always leaves Cargo One
    from `admin@cargoone.co.uk` regardless of the admin's local mail client.
    """
    admin_from = os.environ.get("ADMIN_REPLY_FROM") or "admin@cargoone.co.uk"
    reply_to = admin_from
    quoted = ""
    if original_message:
        quoted_lines = "\n".join(f"&gt; {ln}" for ln in original_message.splitlines())
        quoted = (
            f'<hr style="border:0;border-top:1px solid #eeeeee;margin:22px 0;">'
            f'<p style="margin:0 0 6px;font-size:12px;color:{_BRAND_MUTED};">'
            f'On {datetime.now(timezone.utc).strftime("%d %b %Y")} you wrote:'
            f'{" — " + original_subject if original_subject else ""}</p>'
            f'<pre style="margin:0;font-family:inherit;font-size:12px;color:{_BRAND_MUTED};white-space:pre-wrap;">'
            f'{quoted_lines}</pre>'
        )
    safe_body = "".join(
        f'<p style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#111111;">{para}</p>'
        for para in body_text.strip().split("\n\n") if para.strip()
    ) or f'<p style="margin:0 0 14px;font-size:14px;color:#111111;">{body_text}</p>'
    signoff = (
        f'<p style="margin:22px 0 0;font-size:14px;color:#111111;">Kind regards,<br>'
        f'{admin_name or "The Cargo One team"}<br>'
        f'<a href="mailto:{admin_from}" style="color:{_BRAND_ACCENT};text-decoration:none;">{admin_from}</a></p>'
    )
    body_html = (
        f'<p style="margin:0 0 14px;font-size:15px;">Hi {name or "there"},</p>'
        f'{safe_body}{signoff}{quoted}'
    )
    html = _shell(title=subject, preview=body_text[:120], body_html=body_html)
    text = "\n".join([
        f"Hi {name or 'there'},", "",
        body_text.strip(), "",
        f"Kind regards,",
        admin_name or "The Cargo One team",
        admin_from,
    ])
    return await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="admin_contact_reply",
        from_addr=admin_from, reply_to=reply_to,
    )



# ---------------------------------------------------------------------------
# Round 13 — Ops backfill: nudge drivers to add a phone number
# ---------------------------------------------------------------------------

def render_driver_add_phone_nudge(*, driver_name: str, profile_url: str) -> tuple[str, str, str]:
    """Nudge email to drivers whose phone number is missing / malformed."""
    subject = "Add your phone to keep receiving Cargo One jobs"
    body_html = f"""
      <p style="margin:0 0 14px;font-size:15px;">Hi {driver_name or 'there'},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.65;color:#374151;">
        A quick heads-up — <strong>your Cargo One account is missing a valid
        phone number</strong>. Customers can only reach you by phone once a
        booking is confirmed, so without one you'll appear
        harder-to-reach and may miss dispatch calls.
      </p>
      <p style="margin:0 0 20px;font-size:14px;line-height:1.65;color:#374151;">
        It takes 30 seconds — tap the button below, sign in, and add a UK
        mobile (07…) or an international number in the format +44…
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0;">
        <tr><td align="center">
          <a href="{profile_url}" style="display:inline-block;background:{_BRAND_ACCENT};color:#ffffff;font-weight:700;font-size:14px;padding:12px 24px;border-radius:999px;text-decoration:none;">
            Add my phone number
          </a>
        </td></tr>
      </table>
      <p style="margin:20px 0 0;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
        Already added? You can ignore this email — this nudge is sent once
        by our ops team when the account audit flags a missing number.
      </p>
    """
    text = "\n".join([
        f"Hi {driver_name or 'there'},", "",
        "Your Cargo One account is missing a valid phone number.",
        "Customers can only reach you by phone once a booking is confirmed.", "",
        f"Add your phone here: {profile_url}", "",
        "Already added? Ignore this — the ops audit only mails once.",
        "", "— Cargo One",
    ])
    html = _shell(title=subject, preview="Add your phone so customers can reach you.", body_html=body_html)
    return subject, html, text


async def send_driver_add_phone_nudge_email(db, *, driver: dict) -> dict:
    to = driver.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    profile_url = f"{_APP_ORIGIN}/driver/profile"
    subject, html, text = render_driver_add_phone_nudge(
        driver_name=driver.get("name") or "",
        profile_url=profile_url,
    )
    return await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="driver_add_phone_nudge",
        user_id=driver.get("id"),
    )


# ---------------------------------------------------------------------------
# R23 — driver-cancellation + review notification templates
# ---------------------------------------------------------------------------

def render_driver_cancelled_booking(*, name: str, booking_ref: str,
                                     pickup: str, dropoff: str,
                                     reason_label: str,
                                     reassigning: bool,
                                     is_asap: bool) -> tuple[str, str, str]:
    """Sent to the CUSTOMER when a driver cancels their accepted job."""
    subject = f"Driver cancelled — Cargo One booking {booking_ref[:8]}"
    next_step = (
        "We're already searching for another eligible driver — you'll get an "
        "update as soon as someone accepts."
        if reassigning and is_asap else
        "Your job has been returned to the marketplace and other eligible "
        "drivers can now accept it."
        if reassigning else
        "No further action is needed from you right now. If you'd like a full "
        "refund of your booking fee, you can cancel the booking from your dashboard."
    )
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">
        Unfortunately, the driver assigned to your booking has cancelled.
        We're sorry for the disruption.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:16px 18px;">
          <table width="100%"><tr>
            <td style="font-size:11px;color:{_BRAND_MUTED};letter-spacing:0.6px;text-transform:uppercase;">Booking</td>
            <td align="right" style="font-size:11px;color:{_BRAND_ACCENT};font-weight:700;text-transform:uppercase;letter-spacing:0.6px;">Driver cancelled</td>
          </tr></table>
          <p style="margin:6px 0 12px;font-family:monospace;font-size:13px;color:#374151;">{booking_ref}</p>
          <div style="border-top:1px solid #eeeeee;padding-top:12px;font-size:13px;color:#374151;">
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">From:</span> {pickup}</div>
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">To:</span> {dropoff}</div>
            <div style="padding:4px 0;"><span style="color:{_BRAND_MUTED};">Reason:</span> {reason_label}</div>
          </div>
        </td></tr>
      </table>
      <p style="margin:20px 0 0;font-size:14px;line-height:1.6;color:#374151;">{next_step}</p>
      {_support_line()}
    """
    text = (f"Hi {name or 'there'},\n\n"
            f"The driver assigned to Cargo One booking {booking_ref} has cancelled.\n"
            f"Reason: {reason_label}\n\n{next_step}\n\n"
            "support@cargoone.co.uk\nCargo One")
    return subject, _shell(title=subject, preview="A driver has cancelled — here's what happens next.", body_html=body), text


async def send_driver_cancelled_booking(db, *, user: dict, booking: dict,
                                         reason_label: str, reassigning: bool,
                                         is_asap: bool) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    jb = _job_bits(booking)
    subject, html, text = render_driver_cancelled_booking(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        reason_label=reason_label or "Not specified",
        reassigning=reassigning, is_asap=is_asap,
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="driver_cancelled_booking",
                                booking_id=booking.get("id"),
                                user_id=user.get("id"))


def render_new_review(*, name: str, booking_ref: str, from_name: str,
                       rating: int, comment: str | None,
                       portal_url: str, target_role: str) -> tuple[str, str, str]:
    role_label = "Driver" if target_role == "driver" else "Customer"
    subject = f"New review from {from_name} — Cargo One"
    stars = "★" * max(1, min(5, rating)) + "☆" * (5 - max(1, min(5, rating)))
    comment_block = ""
    if comment:
        safe = comment[:800]
        comment_block = f"""
        <p style="margin:12px 0 0;padding:12px 14px;background:#fafafa;border-left:3px solid {_BRAND_ACCENT};font-size:13px;color:#374151;line-height:1.6;font-style:italic;">
          "{safe}"
        </p>
        """
    body = f"""
      <p style="margin:0 0 12px;font-size:15px;">Hi {name or 'there'},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">
        {from_name or 'A user'} just left you a review on Cargo One.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fafafa;border:1px solid #eeeeee;border-radius:10px;">
        <tr><td style="padding:16px 18px;">
          <table width="100%"><tr>
            <td style="font-size:11px;color:{_BRAND_MUTED};letter-spacing:0.6px;text-transform:uppercase;">Booking</td>
            <td align="right" style="font-size:11px;color:{_BRAND_ACCENT};font-weight:700;text-transform:uppercase;letter-spacing:0.6px;">{role_label} review</td>
          </tr></table>
          <p style="margin:6px 0 8px;font-family:monospace;font-size:13px;color:#374151;">{booking_ref}</p>
          <p style="margin:8px 0 0;font-size:22px;color:{_BRAND_ACCENT};letter-spacing:2px;">{stars}</p>
          <p style="margin:2px 0 0;font-size:12px;color:{_BRAND_MUTED};">Rating: {rating} / 5</p>
          {comment_block}
        </td></tr>
      </table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;">
        <tr><td>
          <a href="{portal_url}" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">
            View review & reply
          </a>
        </td></tr>
      </table>
      {_support_line()}
    """
    text = (f"Hi {name or 'there'},\n\n"
            f"{from_name or 'A user'} left you a {rating}-star review on Cargo One.\n"
            f"Booking: {booking_ref}\n\n"
            f'{"Comment: " + comment if comment else ""}\n\n'
            f"View & reply: {portal_url}\n\nCargo One")
    return subject, _shell(title=subject, preview=f"{rating}-star review from {from_name}", body_html=body), text


async def send_new_review(db, *, target_user: dict, from_user: dict,
                            booking: dict, rating: int, comment: str | None) -> dict:
    to = target_user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    target_role = (target_user.get("role") or "").lower()
    portal_path = "/driver/profile" if target_role == "driver" else "/customer/profile"
    portal_url = f"{_APP_ORIGIN}{portal_path}"
    subject, html, text = render_new_review(
        name=target_user.get("name") or "",
        booking_ref=booking.get("id") or "",
        from_name=from_user.get("name") or "A user",
        rating=int(rating or 5),
        comment=comment,
        portal_url=portal_url,
        target_role=target_role,
    )
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                template="new_review",
                                booking_id=booking.get("id"),
                                user_id=target_user.get("id"))


# ---------------------------------------------------------------------------
# R45 — Delivery Cash Reminder
#
# Fired when the driver transitions the booking to `on_route` (i.e. cargo
# has been picked up and they're now heading to the customer). This is the
# moment the customer needs to know the EXACT cash figure to have ready.
# Idempotent — guarded server-side by `cash_reminder_sent_at` on the booking.
# ---------------------------------------------------------------------------

def render_cash_on_delivery_reminder(
    *, name: str, booking_ref: str, pickup: str, dropoff: str,
    driver_name: str, driver_charge: float,
    booking_url: str,
) -> tuple[str, str, str]:
    subject = f"Have £{driver_charge:.2f} ready — your driver is on the way"
    body = f"""
      <p style="margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">Have your cash ready 💷</p>
      <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#374151;">
        Hi {name or 'there'} — {driver_name or 'your driver'} has picked up your cargo and is now heading to you.
      </p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FEF2F2;border:1px solid #FCA5A5;border-radius:12px;">
        <tr><td style="padding:22px 20px;text-align:center;">
          <p style="margin:0 0 4px;font-size:11px;color:{_BRAND_ACCENT};letter-spacing:1.2px;text-transform:uppercase;font-weight:700;">Pay driver on delivery</p>
          <p style="margin:0;font-size:34px;font-weight:800;color:{_BRAND_ACCENT};letter-spacing:-0.5px;">£{driver_charge:.2f}</p>
          <p style="margin:6px 0 0;font-size:12px;color:{_BRAND_MUTED};">Please pay the driver directly on delivery.</p>
        </td></tr>
      </table>
      {_booking_route_block(pickup, dropoff, "transport")}
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:20px 0;">
        <tr><td>
          <a href="{booking_url}" style="display:inline-block;padding:12px 22px;background:{_BRAND_PRIMARY};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:13px;">
            Track driver
          </a>
        </td></tr>
      </table>
      <p style="margin:16px 0 0;font-size:12px;color:{_BRAND_MUTED};">
        Booking ref: <span style="font-family:monospace;">{booking_ref}</span>
      </p>
      {_support_line()}
    """
    text = (
        f"Have your cash ready\n\n"
        f"Hi {name or 'there'},\n"
        f"{driver_name or 'Your driver'} has picked up your cargo and is heading to you.\n\n"
        f"Please have £{driver_charge:.2f} ready to pay the driver on delivery.\n\n"
        f"From: {pickup}\nTo: {dropoff}\nBooking: {booking_ref}\n\n"
        f"Track driver: {booking_url}\n\nCargo One"
    )
    return subject, _shell(
        title=subject,
        preview=f"Have £{driver_charge:.2f} in cash ready for {driver_name or 'your driver'}.",
        body_html=body,
    ), text


async def send_cash_on_delivery_reminder(
    db, *, user: dict, booking: dict, driver: dict,
) -> dict:
    """Email the customer the exact cash figure once the driver is en route."""
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    driver_charge = float(booking.get("driver_charge") or booking.get("balance_due") or 0)
    if driver_charge <= 0:
        return {"status": "skipped", "reason": "no_driver_charge"}
    jb = _job_bits(booking)
    booking_url = f"{_APP_ORIGIN}/customer/booking/{booking.get('id') or ''}"
    subject, html, text = render_cash_on_delivery_reminder(
        name=user.get("name") or "",
        booking_ref=booking.get("id") or "",
        pickup=jb["pickup"], dropoff=jb["dropoff"],
        driver_name=driver.get("name") or "",
        driver_charge=driver_charge,
        booking_url=booking_url,
    )
    return await _send_and_log(
        db, to=to, subject=subject, html=html, text=text,
        template="cash_on_delivery_reminder",
        booking_id=booking.get("id"),
        user_id=user.get("id"),
    )


def _admin_alert_recipients() -> list:
    raw = os.environ.get("ADMIN_ALERT_EMAILS") or ""
    emails = [e.strip() for e in raw.split(",") if e.strip()]
    return emails or ["admin@cargoone.co.uk"]


async def send_driver_problem_report(db, *, details: dict) -> list:
    from html import escape as esc
    issue = details.get("issue") or {}
    d, c, loc, pay = details["driver"], details["customer"], details["driver_location"], details["payment"]
    ref = details.get("booking_id") or ""
    money = lambda v: f"£{float(v):.2f}" if v is not None else "—"
    rows = [
        ("Job", details.get("job_title") or "—"),
        ("Booking ref", ref),
        ("Job type", " / ".join(x for x in [details.get("job_type"), details.get("pricing_type")] if x) or "—"),
        ("Pickup", details.get("pickup_address") or "—"),
        ("Drop-off", details.get("dropoff_address") or "—"),
        ("Booking status", details.get("status") or "—"),
        ("Scheduled", details.get("scheduled_at") or "—"),
        ("Driver", d.get("name") or "—"),
        ("Driver phone", d.get("phone") or "—"),
        ("Driver email", d.get("email") or "—"),
        ("Driver last location", f"{loc['lat']}, {loc['lng']}" if loc.get("maps_url") else "Unknown"),
        ("Location time", loc.get("at") or "—"),
        ("Customer", c.get("name") or "—"),
        ("Customer phone", c.get("phone") or "No phone on file"),
        ("Customer email", c.get("email") or "—"),
        ("Reason", issue.get("reason_label") or "—"),
        ("Note", issue.get("note") or "—"),
        ("Reported at", issue.get("created_at") or "—"),
        ("Payment", f"{pay.get('payment_status') or '—'} · deposit {money(pay.get('deposit_amount'))} · driver {money(pay.get('driver_charge'))}"),
    ]
    links = []
    if loc.get("maps_url"):
        links.append(f'<a href="{esc(loc["maps_url"])}">Open driver location in Google Maps</a>')
    links.append(f'<a href="{esc(details["admin_url"])}">Open in admin</a>')
    html = (
        "<h2>Needs attention: driver reported a problem</h2><table cellpadding='4'>"
        + "".join(f"<tr><td><b>{esc(str(k))}</b></td><td>{esc(str(v))}</td></tr>" for k, v in rows)
        + "</table><p>" + " &nbsp;|&nbsp; ".join(links) + "</p>"
    )
    text = "\n".join(f"{k}: {v}" for k, v in rows)
    if loc.get("maps_url"):
        text += f"\nGoogle Maps: {loc['maps_url']}"
    text += f"\nOpen in admin: {details['admin_url']}"
    subject = f"Needs attention: {issue.get('reason_label') or 'problem'} on {details.get('job_title') or 'booking'} ({ref[:8]})"
    results = []
    for to in _admin_alert_recipients():
        results.append(await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                                           template="driver_problem_report", booking_id=ref))
    return results


# ---------------------------------------------------------------------------
# Newsletter — welcome + issues (separate shell/sender so existing emails stay untouched)
# ---------------------------------------------------------------------------
import html as _html_mod
import re as _re

NEWSLETTER_ADMIN = "admin@cargoone.co.uk"
_NL_CUSTOMER_IOS = "https://apps.apple.com/app/cargoone-courier-delivery/id6822449616"
_NL_CUSTOMER_ANDROID = "https://play.google.com/store/apps/details?id=co.uk.cargoone.customer"


def _nl_base() -> str:
    return (os.environ.get("APP_BASE_URL") or "https://cargoone.co.uk").rstrip("/")


def newsletter_unsubscribe_urls(token: str) -> tuple[str, str]:
    """(page URL for the footer link, one-click API URL for List-Unsubscribe)."""
    base = _nl_base()
    return (f"{base}/newsletter/unsubscribe?token={token}",
            f"{base}/api/newsletter/unsubscribe?token={token}")


def _nl_sender() -> str:
    addr = _sender()
    m = _re.search(r"<([^>]+)>", addr)
    return f"CargoOne Team <{m.group(1) if m else addr.strip()}>"


def _nl_shell(*, title: str, preview: str, body_html: str, unsubscribe_url: str) -> str:
    t = _html_mod.escape(title)
    p = _html_mod.escape(preview or "")
    u = _html_mod.escape(unsubscribe_url, quote=True)
    return f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t}</title></head>
<body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,Helvetica,sans-serif;color:{_BRAND_PRIMARY}">
  <span style="display:none;visibility:hidden;opacity:0;color:transparent;height:0;width:0;max-height:0;max-width:0;overflow:hidden;">{p}</span>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="background:#f4f4f5;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" cellpadding="0" cellspacing="0" width="600" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
        <tr><td style="padding:24px 28px;border-bottom:1px solid #eeeeee;">
          <table width="100%"><tr>
            <td style="font-size:22px;font-weight:700;color:{_BRAND_PRIMARY};letter-spacing:-0.3px;">CargoOne</td>
            <td align="right" style="font-size:11px;color:{_BRAND_MUTED};text-transform:uppercase;letter-spacing:1px;">Your transport. Your choice. Your price.</td>
          </tr></table>
        </td></tr>
        <tr><td style="padding:28px;">{body_html}</td></tr>
        <tr><td style="padding:20px 28px;background:#fafafa;border-top:1px solid #eeeeee;font-size:12px;color:{_BRAND_MUTED};line-height:1.6;">
          CargoOne · Suite RA01, 195–197 Wood Street, London E17 3NU · <a href="mailto:{NEWSLETTER_ADMIN}" style="color:{_BRAND_MUTED};text-decoration:underline;">{NEWSLETTER_ADMIN}</a><br>
          You're receiving this because you subscribed at cargoone.co.uk.<br>
          <a href="{u}" style="color:{_BRAND_MUTED};text-decoration:underline;">Unsubscribe</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>"""


_P = f'style="margin:0 0 14px;font-size:14px;line-height:1.65;color:#111111;"'
_A = f'style="color:{_BRAND_ACCENT};text-decoration:underline;"'
_LINK_RE = _re.compile(r"\[([^\]\n]{1,200})\]\((https?://[^\s)]+)\)|(https?://[^\s<]+)")


def _nl_inline(text: str) -> str:
    out, pos = [], 0
    for m in _LINK_RE.finditer(text):
        out.append(_html_mod.escape(text[pos:m.start()]))
        if m.group(2):
            label, url = m.group(1), m.group(2)
        else:
            url = m.group(3).rstrip(".,;:!?")
            label = url
            trail = m.group(3)[len(url):]
        out.append(f'<a href="{_html_mod.escape(url, quote=True)}" {_A}>{_html_mod.escape(label)}</a>')
        if not m.group(2) and trail:
            out.append(_html_mod.escape(trail))
        pos = m.end()
    out.append(_html_mod.escape(text[pos:]))
    return "".join(out)


def newsletter_body_to_html(body: str) -> str:
    paras = [p.strip() for p in _re.split(r"\n\s*\n", (body or "").replace("\r\n", "\n")) if p.strip()]
    return "".join(f"<p {_P}>{'<br>'.join(_nl_inline(l) for l in p.split(chr(10)))}</p>" for p in paras)


def _nl_text_footer(unsub_page: str) -> str:
    return ("\n\n--\nCargoOne · Suite RA01, 195–197 Wood Street, London E17 3NU · admin@cargoone.co.uk\n"
            "You're receiving this because you subscribed at cargoone.co.uk.\n"
            f"Unsubscribe: {unsub_page}")


def render_newsletter_issue(*, subject: str, preview_text: str, body: str, token: str) -> tuple[str, str, str]:
    page, _ = newsletter_unsubscribe_urls(token)
    sign = f"<p {_P}>CargoOne Team</p>"
    html = _nl_shell(title=subject, preview=preview_text or "", body_html=newsletter_body_to_html(body) + sign,
                     unsubscribe_url=page)
    text = (body or "").strip() + "\n\nCargoOne Team" + _nl_text_footer(page)
    return subject, html, text


def render_newsletter_welcome(*, token: str) -> tuple[str, str, str]:
    subject = "Welcome to CargoOne"
    page, _ = newsletter_unsubscribe_urls(token)
    li = 'style="margin:0 0 6px;font-size:14px;line-height:1.6;color:#111111;"'
    body_html = (
        f"<p {_P}>Thanks for subscribing to CargoOne news.</p>"
        f"<p {_P}>CargoOne is a UK marketplace for courier, man and van, removals, vehicle transport and recovery, with document-checked drivers. Book 24/7.</p>"
        f"<p {_P}><strong>Four ways to book:</strong></p>"
        f'<ul style="margin:0 0 14px;padding-left:20px;">'
        f"<li {li}><strong>Bid Jobs</strong> – post your job and choose from drivers' offers.</li>"
        f"<li {li}><strong>Fixed Price Jobs</strong> – set your price and a driver accepts it.</li>"
        f"<li {li}><strong>ASAP Transport</strong> – see your price and book a nearby driver now.</li>"
        f"<li {li}><strong>ASAP Recovery</strong> – 24/7 vehicle recovery from nearby drivers.</li></ul>"
        f'<p {_P}>Post your first job free at <a href="https://cargoone.co.uk" {_A}>https://cargoone.co.uk</a></p>'
        f'<p {_P}>Get the app: <a href="{_NL_CUSTOMER_IOS}" {_A}>App Store</a> · <a href="{_NL_CUSTOMER_ANDROID}" {_A}>Google Play</a></p>'
        f"<p {_P}>We send one short email a month.</p>"
        f"<p {_P}>CargoOne Team</p>"
    )
    html = _nl_shell(title=subject, preview="Thanks for subscribing to CargoOne news.", body_html=body_html,
                     unsubscribe_url=page)
    text = "\n".join([
        "Thanks for subscribing to CargoOne news.", "",
        "CargoOne is a UK marketplace for courier, man and van, removals, vehicle transport and recovery, with document-checked drivers. Book 24/7.", "",
        "Four ways to book:",
        "- Bid Jobs – post your job and choose from drivers' offers.",
        "- Fixed Price Jobs – set your price and a driver accepts it.",
        "- ASAP Transport – see your price and book a nearby driver now.",
        "- ASAP Recovery – 24/7 vehicle recovery from nearby drivers.", "",
        "Post your first job free at https://cargoone.co.uk", "",
        f"App Store: {_NL_CUSTOMER_IOS}",
        f"Google Play: {_NL_CUSTOMER_ANDROID}", "",
        "We send one short email a month.", "",
        "CargoOne Team",
    ]) + _nl_text_footer(page)
    return subject, html, text


async def _send_newsletter_email(db, *, to: str, subject: str, html: str, text: str,
                                 template: str, token: str) -> dict[str, Any]:
    """Like _send_and_log but with List-Unsubscribe headers. Never raises."""
    sender = _nl_sender()
    _, one_click = newsletter_unsubscribe_urls(token)
    entry: dict[str, Any] = {
        "at": _now_iso(), "to": to, "template": template, "booking_id": None, "user_id": None,
        "subject": subject, "provider": "resend", "sender": sender, "reply_to": NEWSLETTER_ADMIN,
        "status": "pending", "provider_id": None, "error": None,
    }
    if _is_test_address(to):
        entry.update(status="skipped", reason="test_address")
    elif not _configured():
        entry["status"] = "skipped"
        entry["error"] = "RESEND_API_KEY not configured — email not sent"
    else:
        try:
            resend.api_key = os.environ["RESEND_API_KEY"]
            params = {
                "from": sender, "to": [to], "subject": subject, "html": html, "text": text,
                "reply_to": NEWSLETTER_ADMIN,
                "headers": {
                    "List-Unsubscribe": f"<mailto:{NEWSLETTER_ADMIN}?subject=unsubscribe>, <{one_click}>",
                    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
                },
            }
            resp = await asyncio.to_thread(resend.Emails.send, params)
            entry["status"] = "sent"
            entry["provider_id"] = resp.get("id") if isinstance(resp, dict) else None
        except Exception as e:  # pragma: no cover
            entry["status"] = "failed"
            entry["error"] = str(e)[:500]
            logger.warning("newsletter email FAILED: template=%s err=%s", template, e)
    try:
        await db.email_log.insert_one(entry)
    except Exception:
        pass
    return {"status": entry["status"], "id": entry.get("provider_id"), "error": entry.get("error")}


async def send_newsletter_welcome(db, *, to: str, token: str) -> dict[str, Any]:
    subject, html, text = render_newsletter_welcome(token=token)
    return await _send_newsletter_email(db, to=to, subject=subject, html=html, text=text,
                                        template="newsletter_welcome", token=token)


async def send_newsletter_issue_email(db, *, to: str, token: str, subject: str,
                                      preview_text: str, body: str, template: str = "newsletter_issue") -> dict[str, Any]:
    s, html, text = render_newsletter_issue(subject=subject, preview_text=preview_text, body=body, token=token)
    return await _send_newsletter_email(db, to=to, subject=s, html=html, text=text, template=template, token=token)


# --------------------------------------------------------------------------
# Admin announcement to approved drivers — one email per driver.
# --------------------------------------------------------------------------
def announcement_unsubscribe_urls(token: str) -> tuple[str, str]:
    """(page URL for the footer link, one-click API URL for List-Unsubscribe)."""
    base = _nl_base()
    return (f"{base}/announcements/unsubscribe?token={token}",
            f"{base}/api/announcements/unsubscribe?token={token}")


def render_driver_announcement(*, name: str, title: str, body: str,
                               unsubscribe_url: str | None = None) -> tuple[str, str, str]:
    import html as _html
    first = (name or "").strip().split(" ")[0] if (name or "").strip() else "there"
    signed = body.rstrip().endswith("CargoOne Team")
    sign_html = "" if signed else '<p style="margin:0;font-size:14px;line-height:1.6;color:#374151;">Kind regards,<br>CargoOne Team</p>'
    body_html = f"""
      <p style="margin:0 0 12px;font-size:20px;font-weight:700;letter-spacing:-0.3px;color:{_BRAND_PRIMARY};">{_html.escape(title)}</p>
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#374151;">Hello {_html.escape(first)},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;white-space:pre-line;">{_html.escape(body)}</p>
      {sign_html}
    """
    text = f"Hello {first},\n\n{body}" + ("" if signed else "\n\nKind regards,\nCargoOne Team")
    html = _shell(title=_html.escape(title), preview=_html.escape(body[:90]), body_html=body_html)
    if unsubscribe_url:
        u = _html.escape(unsubscribe_url, quote=True)
        html = html.replace(
            "Need help? Reply to this email and we'll get right back to you.",
            "Need help? Reply to this email and we'll get right back to you.<br>"
            f'<a href="{u}" style="color:{_BRAND_MUTED};text-decoration:underline;">Unsubscribe from updates</a>', 1)
        text += f"\n\nUnsubscribe from updates: {unsubscribe_url}"
    return title, html, text


async def send_driver_announcement(db, *, user: dict, title: str, body: str,
                                   unsubscribe_token: str | None = None) -> dict:
    to = user.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    page = headers = None
    if unsubscribe_token:
        page, one_click = announcement_unsubscribe_urls(unsubscribe_token)
        headers = {
            "List-Unsubscribe": f"<mailto:admin@cargoone.co.uk?subject=unsubscribe>, <{one_click}>",
            "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
        }
    subject, html, text = render_driver_announcement(name=user.get("name") or "", title=title, body=body,
                                                     unsubscribe_url=page)
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text,
                               template="driver_announcement", user_id=user.get("id"),
                               reply_to="admin@cargoone.co.uk", headers=headers)


# --------------------------------------------------------------------------
# Job alerts: a new Bid Job / Fixed Price Job that suits the driver's vehicle.
# --------------------------------------------------------------------------
def job_alert_unsubscribe_url(token: str) -> str:
    return f"{_nl_base()}/api/job-alerts/unsubscribe?token={token}"


def render_job_alert(*, name: str, job_type: str, job_id: str, title: str, pickup_town: str, dropoff_town: str,
                     collection_date: str, distance_miles: int | None, vehicle: str,
                     unsubscribe_url: str) -> tuple[str, str, str]:
    esc = _html_mod.escape
    first = (name or "").split()[0] if (name or "").split() else "there"
    subject = f"New {job_type}: {pickup_town} → {dropoff_town}"
    job_url = f"https://cargoone.co.uk/driver/job/{job_id}"
    rows = [("Job type", job_type), ("What", title), ("From", pickup_town), ("To", dropoff_town),
            ("Collection date", collection_date)]
    if distance_miles is not None:
        rows.append(("Distance from you", f"{distance_miles} mi"))
    if vehicle:
        rows.append(("Suggested vehicle", vehicle))
    table = "".join(
        f'<tr><td style="padding:6px 12px 6px 0;font-size:13px;color:{_BRAND_MUTED};white-space:nowrap;">{esc(k)}</td>'
        f'<td style="padding:6px 0;font-size:14px;color:{_BRAND_PRIMARY};font-weight:600;">{esc(str(v or "—"))}</td></tr>'
        for k, v in rows)
    body = f"""
      <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#374151;">Hello {esc(first)},</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">A new job has been posted on CargoOne that suits your vehicle.</p>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">{table}</table>
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;"><tr><td>
        <a href="{esc(job_url, quote=True)}" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">View job</a>
      </td></tr></table>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">Open the CargoOne Driver app to send an offer or accept the job.</p>
      <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;">CargoOne Team</p>
      <p style="margin:0;font-size:12px;line-height:1.6;color:{_BRAND_MUTED};">You're getting this because you're an approved CargoOne driver.
        <a href="{esc(unsubscribe_url, quote=True)}" style="color:{_BRAND_MUTED};text-decoration:underline;">Turn off job alert emails</a></p>
    """
    lines = [f"Hello {first},", "", "A new job has been posted on CargoOne that suits your vehicle.", ""]
    lines += [f"{k}: {v or '—'}" for k, v in rows]
    lines += ["", f"View job: {job_url}", "", "Open the CargoOne Driver app to send an offer or accept the job.", "",
              "CargoOne Team", "",
              "You're getting this because you're an approved CargoOne driver.",
              f"Turn off job alert emails: {unsubscribe_url}"]
    return subject, _shell(title=subject, preview=subject, body_html=body), "\n".join(lines)


async def send_job_alert_email(db, *, driver: dict, unsubscribe_token: str, **fields) -> dict:
    to = driver.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    url = job_alert_unsubscribe_url(unsubscribe_token)
    subject, html, text = render_job_alert(name=driver.get("name") or "", unsubscribe_url=url, **fields)
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text, template="job_alert",
                               user_id=driver.get("id"),
                               headers={"List-Unsubscribe": f"<{url}>", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"})


# --------------------------------------------------------------------------
# Missing-documents reminder for drivers who haven't finished signing up.
# --------------------------------------------------------------------------
DOC_PLAIN_NAMES = {
    "driving_licence": "Driving licence",
    "insurance": "Insurance certificate",
    "vehicle_registration": "V5C vehicle registration",
    "vehicle_photos": "Vehicle photos",
    "profile_photo": "Profile photo (clear face, no logos)",
    "proof_of_address": "Proof of address",
}


def render_docs_reminder(*, name: str, subject: str, doc_types: list, changes_requested: bool,
                         reason: str | None, unsubscribe_url: str) -> tuple[str, str, str]:
    esc = _html_mod.escape
    first = (name or "").split()[0] if (name or "").split() else "there"
    names = [DOC_PLAIN_NAMES.get(t, t.replace("_", " ").capitalize()) for t in doc_types]
    intro = ("We've asked you to update some documents:" if changes_requested
             else "You've started your CargoOne driver sign-up. These documents are still missing:")
    p = 'style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;"'
    items = "".join(f'<li style="margin:0 0 4px;">{esc(n)}</li>' for n in names)
    reason_html = f"<p {p}>{esc(reason)}</p>" if changes_requested and reason else ""
    body = f"""
      <p {p}>Hello {esc(first)},</p>
      <p {p}>{intro}</p>
      <ul style="margin:0 0 16px;padding-left:20px;font-size:14px;line-height:1.6;color:#111111;">{items}</ul>
      {reason_html}
      <p {p}>Upload them in the CargoOne Driver app (Profile → Documents) or at
        <a href="https://cargoone.co.uk/driver/documents" style="color:{_BRAND_ACCENT};">https://cargoone.co.uk/driver/documents</a>.
        We check documents as soon as they're in.</p>
      <p {p}>It's free to join for drivers.</p>
      <p {p}>CargoOne Team</p>
      <p style="margin:0;font-size:12px;line-height:1.6;color:{_BRAND_MUTED};">Don't want these reminders?
        <a href="{esc(unsubscribe_url, quote=True)}" style="color:{_BRAND_MUTED};text-decoration:underline;">Unsubscribe</a></p>
    """
    lines = [f"Hello {first},", "", intro] + [f"- {n}" for n in names]
    if changes_requested and reason:
        lines += ["", reason]
    lines += ["", "Upload them in the CargoOne Driver app (Profile → Documents) or at https://cargoone.co.uk/driver/documents. "
              "We check documents as soon as they're in.", "", "It's free to join for drivers.", "", "CargoOne Team", "",
              f"Don't want these reminders? Unsubscribe: {unsubscribe_url}"]
    return subject, _shell(title=subject, preview=subject, body_html=body), "\n".join(lines)


async def send_docs_reminder_email(db, *, driver: dict, unsubscribe_token: str, subject: str, doc_types: list,
                                   changes_requested: bool, reason: str | None = None) -> dict:
    to = driver.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    page, one_click = announcement_unsubscribe_urls(unsubscribe_token)
    subj, html, text = render_docs_reminder(name=driver.get("name") or "", subject=subject, doc_types=doc_types,
                                            changes_requested=changes_requested, reason=reason, unsubscribe_url=page)
    return await _send_and_log(db, to=to, subject=subj, html=html, text=text, template="docs_reminder",
                               user_id=driver.get("id"),
                               headers={"List-Unsubscribe": f"<{one_click}>", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"})


# --------------------------------------------------------------------------
# Customer follow-ups for open Bid Jobs: offers waiting, collection close, no offers yet.
# --------------------------------------------------------------------------
def customer_followup_unsubscribe_url(token: str) -> str:
    return f"{_nl_base()}/api/followups/unsubscribe?token={token}"


FOLLOWUP_TEMPLATES = {"offers": "followup_offers", "close": "followup_close", "nooffers": "followup_nooffers"}


def render_customer_followup(*, kind: str, name: str, job_id: str, title: str, pickup_town: str, dropoff_town: str,
                             offers: list, unsubscribe_url: str) -> tuple[str, str, str]:
    esc = _html_mod.escape
    first = (name or "").split()[0] if (name or "").split() else "there"
    job_url = f"https://cargoone.co.uk/customer/job/{job_id}"
    route = f"{pickup_town} → {dropoff_town}"
    p = 'style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#374151;"'

    def button(label: str) -> str:
        return (f'<table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 16px;"><tr><td>'
                f'<a href="{esc(job_url, quote=True)}" style="display:inline-block;padding:14px 28px;background:{_BRAND_ACCENT};'
                f'color:#ffffff;text-decoration:none;font-weight:600;border-radius:8px;font-size:14px;">{label}</a></td></tr></table>')

    if kind == "nooffers":
        subject = f"No offers yet? A few tips: {route}"
        tips = ["Choose a later collection date, so more drivers can plan the route.",
                "Add photos and sizes, so drivers know exactly what to carry.",
                "Post it as a Fixed Price Job: you set your own price and drivers can accept it."]
        intro = [f"Your job {title} hasn't had an offer yet. These often help:"]
        items = "".join(f'<li style="margin:0 0 4px;">{esc(t)}</li>' for t in tips)
        middle = (f'<ul style="margin:0 0 16px;padding-left:20px;font-size:14px;line-height:1.6;color:#111111;">{items}</ul>'
                  + button("Edit your job")
                  + f'<p {p}><a href="https://cargoone.co.uk/get-quote" style="color:{_BRAND_ACCENT};">Post a Fixed Price Job</a></p>')
        text_mid = [f"- {t}" for t in tips] + ["", f"Edit your job: {job_url}", "",
                                               "Post a Fixed Price Job: https://cargoone.co.uk/get-quote"]
    else:
        close = kind == "close"
        subject = "Your collection is tomorrow: book your driver" if close else f"Your offers are waiting: {route}"
        intro = (["Your collection date is tomorrow and your job isn't booked yet."] if close
                 else [f"Drivers have sent offers for your job {title}."])
        offer_lines = [f"{o['driver']} · £{o['total']:.2f} total" for o in offers]
        items = "".join(f'<li style="margin:0 0 4px;">{esc(x)}</li>' for x in offer_lines)
        reply = "You can reply to a driver to ask a question before you accept: open your job and tap Reply on their offer."
        confirm = "Your booking is confirmed when you pay the booking fee."
        plans = "If your plans have changed, you can change the date with Edit job, or cancel the job."
        middle = (f'<ul style="margin:0 0 16px;padding-left:20px;font-size:14px;line-height:1.6;color:#111111;">{items}</ul>'
                  f'<p {p}>{esc(reply)}</p>' + button("View your offers") + f'<p {p}>{esc(confirm)}</p>'
                  + (f'<p {p}>{esc(plans)}</p>' if close else ""))
        text_mid = [f"- {x}" for x in offer_lines] + ["", reply, "", f"View your offers: {job_url}", "", confirm]
        if close:
            text_mid += ["", plans]
    intro_html = "".join(f"<p {p}>{esc(x)}</p>" for x in intro)
    body = f"""
      <p {p}>Hello {esc(first)},</p>
      {intro_html}
      {middle}
      <p {p}>CargoOne Team</p>
      <p style="margin:0;font-size:12px;line-height:1.6;color:{_BRAND_MUTED};">Don't want reminders about your jobs?
        <a href="{esc(unsubscribe_url, quote=True)}" style="color:{_BRAND_MUTED};text-decoration:underline;">Turn them off</a></p>
    """
    lines = [f"Hello {first},", ""] + intro + [""] + text_mid + ["", "CargoOne Team", "",
                                                                f"Don't want reminders about your jobs? Turn them off: {unsubscribe_url}"]
    return subject, _shell(title=subject, preview=subject, body_html=body), "\n".join(lines)


async def send_customer_followup_email(db, *, customer: dict, kind: str, unsubscribe_token: str, **fields) -> dict:
    to = customer.get("email")
    if not to:
        return {"status": "skipped", "reason": "no_email"}
    url = customer_followup_unsubscribe_url(unsubscribe_token)
    subject, html, text = render_customer_followup(kind=kind, name=customer.get("name") or "", unsubscribe_url=url, **fields)
    return await _send_and_log(db, to=to, subject=subject, html=html, text=text, template=FOLLOWUP_TEMPLATES[kind],
                               user_id=customer.get("id"),
                               headers={"List-Unsubscribe": f"<{url}>", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click"})
