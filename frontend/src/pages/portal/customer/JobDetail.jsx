import React, { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ChevronLeft,
  Star,
  ShieldCheck,
  Megaphone,
  Tag as TagIcon,
  Hourglass,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";
import { api } from "@/lib/api";
import { StatusPill } from "@/components/ui-portal/StatusPill";
import { Button } from "@/components/ui-portal/Button";
import { RouteMap } from "@/components/ui-portal/RouteMap";
import { JobExtras } from "@/components/ui-portal/JobExtras";
import { JobFacts } from "@/components/ui-portal/JobFacts";
import { PhotoGallery } from "@/components/ui-portal/PhotoUpload";
import { JobPhotoGallery } from "@/components/ui-portal/JobPhotos";
import { EditJobButton, JobInfoChips } from "@/components/ui-portal/EditJobModal";
import { DriverReviewsSheet } from "@/components/customer/DriverReviewsSheet";
import { BidChat, BidChatButton } from "@/components/ui-portal/BidChat";
import { ConfirmModal } from "@/components/ui-portal/ConfirmModal";

const gbp = (v) => `£${Number(v || 0).toFixed(2)}`;

function acceptText(bid, otherOffers) {
  const pay = bid.booking_fee != null
    ? `Next, you pay the ${gbp(bid.booking_fee)} booking fee by card. You then pay ${gbp(bid.amount)} to the driver on delivery. Total: ${gbp(bid.customer_total)}.`
    : `The driver's price is ${gbp(bid.amount)}, paid to the driver on delivery. You'll see the booking fee on the next page before you pay.`;
  return otherOffers ? `${pay} Accepting this offer closes your other offers.` : pay;
}

export default function CustomerJobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(false);
  const [accepting, setAccepting] = useState(null);
  const [confirmBid, setConfirmBid] = useState(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelBusy, setCancelBusy] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelNote, setCancelNote] = useState("");
  // R69 — Reviews inspector state. `reviewsFor` holds the driver we are
  // currently inspecting; the sheet renders when it is non-null. The
  // customer can preview any bidder's OR the currently accepted driver's
  // written reviews before committing money.
  const [reviewsFor, setReviewsFor] = useState(null);
  const openReviews = useCallback((driverId, driverName) => {
    if (driverId) setReviewsFor({ id: driverId, name: driverName || null });
  }, []);
  const closeReviews = useCallback(() => setReviewsFor(null), []);
  const [chatWith, setChatWith] = useState(null);
  const [chatUnread, setChatUnread] = useState({});

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const [j, bs] = await Promise.all([
        api(`/jobs/${id}`),
        api(`/jobs/${id}/bids`).catch(() => []),
      ]);
      setJob(j);
      setBids(Array.isArray(bs) ? bs : []);
      if (j?.pricing_type === "bidding") {
        const threads = await api(`/jobs/${id}/bid-chats`).catch(() => []);
        setChatUnread(Object.fromEntries((Array.isArray(threads) ? threads : []).map((t) => [t.driver_id, t.unread])));
      }
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function cancelJob() {
    setCancelBusy(true);
    try {
      const body = cancelReason ? { reason: cancelReason, note: cancelNote.trim().slice(0, 300) } : {};
      await api(`/customer/jobs/${id}/cancel`, { method: "POST", body });
      setCancelOpen(false);
      navigate("/customer/bookings", { replace: true });
    } catch (e) {
      // eslint-disable-next-line no-alert
      alert(e?.message || "Could not cancel this job");
    } finally {
      setCancelBusy(false);
    }
  }

  function editInstead() {
    setCancelOpen(false);
    setTimeout(() => document.querySelector('[data-testid="edit-job-button"]')?.click(), 0);
  }

  async function acceptBid(bidId) {
    setAccepting(bidId);
    try {
      await api(`/bids/${bidId}/accept`, { method: "POST" });
      const booking = await api("/bookings", {
        method: "POST",
        body: { job_id: id },
      });
      navigate(`/customer/booking/${booking.id}`, { replace: true });
    } catch (e) {
      // eslint-disable-next-line no-alert
      alert(e?.message || "Could not accept bid");
    } finally {
      setAccepting(null);
      setConfirmBid(null);
    }
  }

  async function goToBookingForFixedJob() {
    try {
      const booking = await api("/bookings", {
        method: "POST",
        body: { job_id: id },
      });
      navigate(`/customer/booking/${booking.id}`, { replace: true });
    } catch (e) {
      // eslint-disable-next-line no-alert
      alert(e?.message || "Could not continue");
    }
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-white px-4 pt-6 md:px-8" data-testid="customer-job-detail">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F4]"
          aria-label="Back"
          data-testid="job-detail-back"
        >
          <ChevronLeft className="h-5 w-5 text-[#111111]" />
        </button>
        <p className="mt-6 text-[13px] text-[#6B7280]">
          {loading ? "Loading job…" : "Job not found."}
        </p>
      </div>
    );
  }

  const priceNum = Number(job.fixed_price || job.suggested_price);
  const hasPrice = Number.isFinite(priceNum) && priceNum > 0;

  return (
    <div className="min-h-screen bg-white pb-6" data-testid="customer-job-detail">
      <header className="flex items-center gap-3 px-4 pt-6 md:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          data-testid="job-detail-back"
          aria-label="Back"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F4] hover:bg-[#E5E7EB]"
        >
          <ChevronLeft className="h-5 w-5 text-[#111111]" />
        </button>
        <h1 className="flex-1 text-[20px] font-bold text-[#111111]">Job Details</h1>
        <button
          type="button"
          onClick={load}
          aria-label="Refresh"
          data-testid="job-detail-refresh"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F4] hover:bg-[#E5E7EB]"
        >
          <RefreshCw className={`h-4 w-4 text-[#111111] ${loading ? "animate-spin" : ""}`} />
        </button>
      </header>

      <div className="mx-auto max-w-[720px] space-y-4 px-4 pt-4 md:px-8">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-[26px] font-bold leading-tight tracking-tight text-[#111111]">
            {job.title}
          </h2>
          <StatusPill status={job.status === "pod_uploaded" ? "delivered" : job.status} />
        </div>

        <RouteMap
          pickup={{ lat: job.pickup_lat, lng: job.pickup_lng, label: "Pickup" }}
          dropoff={{ lat: job.dropoff_lat, lng: job.dropoff_lng, label: "Dropoff" }}
          height={200}
          summary={{
            pickupTown: job.pickup_town,
            dropoffTown: job.dropoff_town,
            distanceMiles: job.distance_miles,
            durationMinutes: job.duration_minutes,
          }}
        />

        <div className="space-y-3 rounded-[12px] bg-[#F9FAFB] p-4">
          <RouteRow color="#16A34A" label="Pickup" value={job.pickup_town} />
          <RouteRow color="#D62828" label="Dropoff" value={job.dropoff_town} />
          <div className="border-t border-[#E5E7EB] pt-2 text-[13px] capitalize text-[#6B7280]">
            {job.distance_miles} mi · {(job.category || "").replace(/_/g, " ")}
          </div>
        </div>

        <div className="rounded-[12px] border border-[#E5E7EB] p-4">
          <p className="text-[11px] font-bold uppercase tracking-[1px] text-[#6B7280]">
            Description
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-[#111111]">
            {job.description || "—"}
          </p>
        </div>

        <JobExtras job={job} />
        <JobFacts job={job} />

        <JobInfoChips job={job} />
        {job.specialist ? <p className="text-[13px] text-[#6B7280]" data-testid="job-specialist-note">Specialist hauliers will send you their own prices.</p> : null}
        <div className="flex flex-wrap items-center gap-2">
          <EditJobButton job={job} onSaved={() => load()} />
        </div>
        <JobPhotoGallery jobId={job.id} canDelete={job.status === "posted" && !job.assigned_driver_id} reloadKey={job.edited_at} testId="customer-job-stored-photos" />

        {Array.isArray(job.photos) && job.photos.length > 0 && (
          <div className="rounded-[12px] border border-[#E5E7EB] p-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[1px] text-[#6B7280]">
              Job photos
            </p>
            <PhotoGallery photos={job.photos} testId="customer-job-photos" />
          </div>
        )}

        <div className="flex items-center justify-between rounded-[12px] bg-[#111111] p-4 text-white">
          <div>
            <p className="text-[13px] text-white/70">
              {job.pricing_type === "fixed" ? "Fixed price" : "Guide price"}
            </p>
            {hasPrice ? (
              <p className="mt-0.5 text-[28px] font-bold tracking-tight">
                £{Number(job.fixed_price || job.suggested_price).toFixed(2)}
              </p>
            ) : job.pricing_type === "bidding" ? (
              <p className="mt-0.5 text-[16px] font-semibold" data-testid="job-price-no-estimate">Drivers will send their prices</p>
            ) : null}
            {hasPrice && job.pricing_type === "bidding" ? (
              <p className="mt-0.5 text-[13px] text-white/70" data-testid="job-price-guide-note">Drivers set their own prices.</p>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[12px] font-semibold text-[#111111]">
            {job.pricing_type === "bidding" ? (
              <>
                <Megaphone className="h-3.5 w-3.5" />
                Open to bids
              </>
            ) : (
              <>
                <TagIcon className="h-3.5 w-3.5" />
                Fixed
              </>
            )}
          </span>
        </div>

        {/* Bidding job — show bid list */}
        {job.status === "posted" && job.pricing_type === "bidding" && (
          <div className="pt-2">
            <h3 className="mb-3 text-[18px] font-bold text-[#111111]">
              Bids ({bids.length})
            </h3>
            {bids.length > 0 ? (
              <p className="-mt-2 mb-3 text-[13px] text-[#6B7280]" data-testid="bids-price-note">
                Prices are set by each driver, so they can differ. Not sure? Message a driver to ask about their price before you accept.
              </p>
            ) : null}
            {bids.length === 0 ? (
              <div
                className="flex flex-col items-center gap-2 py-10 text-center"
                data-testid="bids-empty"
              >
                <Hourglass className="h-8 w-8 text-[#9CA3AF]" />
                <p className="text-[14px] text-[#6B7280]">
                  Waiting for drivers to bid…
                </p>
              </div>
            ) : (
              <ul className="space-y-3">
                {bids.map((b) => (
                  <li
                    key={b.id}
                    className="rounded-[12px] border border-[#E5E7EB] p-4"
                    data-testid={`bid-card-${b.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <Link
                        to={`/driver-profile/${b.driver_id}`}
                        data-testid={`bid-driver-link-${b.id}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#111111] text-[16px] font-bold text-white hover:opacity-90"
                        aria-label="View driver profile"
                      >
                        {b.driver_photo ? (
                          <img src={b.driver_photo} alt="" className="h-full w-full object-cover" data-testid={`bid-driver-photo-${b.id}`} />
                        ) : (
                          (b.driver_name || "D")[0]?.toUpperCase()
                        )}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="text-[14px] font-semibold text-[#111111]">
                            {b.driver_name || "Driver"}
                          </p>
                          {b.verified_driver && (
                            <span
                              className="inline-flex items-center gap-1 rounded-full bg-[#16A34A] px-1.5 py-0.5 text-[9px] font-bold tracking-[0.5px] text-white"
                              data-testid={`verified-${b.id}`}
                            >
                              <ShieldCheck className="h-2.5 w-2.5" />
                              DOCS CHECKED
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-[12px] text-[#6B7280]">
                          {Number(b.driver_review_count) > 0 ? (
                            <>
                              <Star className="h-3 w-3 fill-[#FF6A00] text-[#FF6A00]" />
                              <span>{Number(b.driver_rating || 0).toFixed(1)}</span>
                              <span data-testid={`bid-review-count-${b.id}`}>
                                · {b.driver_review_count} review
                                {b.driver_review_count === 1 ? "" : "s"}
                              </span>
                            </>
                          ) : (
                            <span data-testid={`bid-new-driver-${b.id}`}>New driver</span>
                          )}
                          {b.eta_hours ? (
                            <span>· ~{b.eta_hours}h ETA</span>
                          ) : null}
                        </div>
                      </div>
                      <p className="text-[20px] font-bold text-[#111111]">
                        {gbp(b.customer_total ?? b.amount)}
                      </p>
                    </div>
                    {b.booking_fee != null ? (
                      <div className="mt-3 space-y-1 rounded-[8px] bg-[#F9FAFB] p-3 text-[13px] text-[#374151]" data-testid={`bid-breakdown-${b.id}`}>
                        <p className="flex justify-between gap-3"><span>Booking fee, paid by card when you accept</span><span>{gbp(b.booking_fee)}</span></p>
                        <p className="flex justify-between gap-3"><span>Driver&apos;s price, paid to the driver on delivery</span><span>{gbp(b.amount)}</span></p>
                        <p className="flex justify-between gap-3 font-bold text-[#111111]"><span>Total</span><span>{gbp(b.customer_total)}</span></p>
                      </div>
                    ) : null}
                    {b.message ? (
                      <p className="mt-2 text-[13px] text-[#6B7280]">
                        {b.message}
                      </p>
                    ) : null}
                    <div className="mt-2">
                      <BidChatButton label="Reply" unread={chatUnread[b.driver_id] || 0} onClick={() => setChatWith(b)} testID={`bid-reply-${b.id}`} />
                    </div>
                    {b.job_changed_after_bid ? (
                      <p className="mt-2 text-[12px] font-semibold text-[#92400E]" data-testid={`bid-job-changed-${b.id}`}>Job details changed after this bid</p>
                    ) : null}
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <Button
                        title="Accept offer"
                        small
                        variant="primary"
                        loading={accepting === b.id}
                        onClick={() => setConfirmBid(b)}
                        testID={`accept-bid-${b.id}`}
                      />
                      <button
                        type="button"
                        onClick={() => openReviews(b.driver_id, b.driver_name)}
                        data-testid={`bid-see-reviews-${b.id}`}
                        className="text-[13px] font-semibold text-[#D62828] underline-offset-2 hover:underline"
                      >
                        See reviews
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Fixed price job waiting for driver */}
        {job.status === "posted" && job.pricing_type === "fixed" && (
          <div
            className="flex flex-col items-center gap-2 py-10 text-center"
            data-testid="fixed-waiting"
          >
            <Hourglass className="h-8 w-8 text-[#9CA3AF]" />
            <p className="text-[14px] text-[#6B7280]">
              Waiting for a driver to accept the fixed price…
            </p>
          </div>
        )}

        {/* Driver accepted */}
        {job.status === "accepted" && (
          <div className="space-y-3">
            <div
              className="flex items-start gap-3 rounded-[12px] bg-[#F0FDF4] p-4"
              data-testid="accepted-box"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#16A34A]" />
              <div className="flex-1">
                <p className="text-[14px] text-[#111111]">
                  {job.assigned_driver_name
                    ? `${job.assigned_driver_name} accepted your job!`
                    : "Driver accepted your job!"}
                  {" "}
                  Pay the booking fee to unlock contact details and chat.
                </p>
                {job.assigned_driver_id && (
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[12px] text-[#6B7280]">
                    {Number(bids.find((x) => x.driver_id === job.assigned_driver_id)?.driver_review_count) > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3 fill-[#FF6A00] text-[#FF6A00]" />
                        <b className="text-[#111111]">
                          {Number(job.assigned_driver_rating).toFixed(1)}
                        </b>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        openReviews(job.assigned_driver_id, job.assigned_driver_name)
                      }
                      data-testid="accepted-see-reviews"
                      className="text-[13px] font-semibold text-[#D62828] underline-offset-2 hover:underline"
                    >
                      See reviews before paying
                    </button>
                  </div>
                )}
              </div>
            </div>
            <Button
              title="Continue to Payment"
              variant="primary"
              onClick={goToBookingForFixedJob}
              testID="continue-to-payment-button"
            />
          </div>
        )}
      </div>

      {job.status === "posted" && !job.assigned_driver_id && job.service_timing !== "asap" && (
        <div className="mx-4 md:mx-8">
          <button
            type="button"
            onClick={() => setCancelOpen(true)}
            data-testid="customer-cancel-job-btn"
            className="w-full rounded-[12px] border border-[#E5E7EB] py-3 text-[13px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2]"
          >
            Cancel job
          </button>
        </div>
      )}

      {cancelOpen ? (
        <ConfirmModal
          title="Cancel this job?"
          body={
            <CancelReasonFields
              reason={cancelReason}
              note={cancelNote}
              onReason={setCancelReason}
              onNote={setCancelNote}
              onEdit={editInstead}
            />
          }
          confirmLabel="Cancel job"
          cancelLabel="Keep job"
          busy={cancelBusy}
          onConfirm={cancelJob}
          onCancel={() => setCancelOpen(false)}
          testId="customer-cancel-job-modal"
        />
      ) : null}

      {confirmBid ? (
        <ConfirmModal
          title={`Accept ${confirmBid.driver_name || "this driver"}'s offer?`}
          body={acceptText(confirmBid, bids.length > 1)}
          confirmLabel="Accept and continue"
          cancelLabel="Go back"
          busy={accepting === confirmBid.id}
          onConfirm={() => acceptBid(confirmBid.id)}
          onCancel={() => { if (!accepting) setConfirmBid(null); }}
          testId="accept-offer-confirm"
        />
      ) : null}

      {chatWith ? (
        <BidChat
          jobId={id}
          driverId={chatWith.driver_id}
          title={chatWith.driver_name || "Driver"}
          onClose={() => { setChatWith(null); load(); }}
        />
      ) : null}

      {/* R69 — Driver reviews inspector (bidding + fixed-price accepted). */}
      <DriverReviewsSheet
        driverId={reviewsFor?.id}
        driverName={reviewsFor?.name}
        open={!!reviewsFor}
        onClose={closeReviews}
      />
    </div>
  );
}

function RouteRow({ color, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="h-3 w-3 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
      />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-[0.6px] text-[#6B7280]">
          {label}
        </p>
        <p className="text-[15px] font-semibold text-[#111111]">{value}</p>
      </div>
    </div>
  );
}

const CANCEL_REASONS = [
  ["no_offers", "No offers yet"],
  ["price_too_high", "Offers were too high"],
  ["found_elsewhere", "Found another way to move it"],
  ["plans_changed", "My plans changed"],
  ["wrong_details", "I posted the wrong details"],
  ["other", "Other"],
];

// Rendered inside ConfirmModal's <p>, so phrasing elements only (span/label/select/textarea/button).
function CancelReasonFields({ reason, note, onReason, onNote, onEdit }) {
  const nudge = reason === "no_offers" || reason === "price_too_high";
  return (
    <>
      <span className="block">It will be removed from the marketplace. No booking fee has been taken.</span>
      <label className="mt-4 block">
        <span className="mb-1 block text-[13px] font-semibold text-[#111111]">Why are you cancelling? (optional)</span>
        <select value={reason} onChange={(e) => onReason(e.target.value)} data-testid="cancel-reason-select"
          className="w-full rounded-[12px] border border-[#E5E7EB] bg-white px-3 py-2.5 text-[14px] text-[#111111]">
          <option value="">Choose a reason</option>
          {CANCEL_REASONS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
      </label>
      {reason ? (
        <label className="mt-3 block">
          <span className="mb-1 block text-[13px] font-semibold text-[#111111]">Anything else? (optional)</span>
          <textarea value={note} maxLength={300} rows={3} onChange={(e) => onNote(e.target.value.slice(0, 300))} data-testid="cancel-note-input"
            className="w-full rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-[14px] text-[#111111]" />
          <span className="block text-right text-[12px] text-[#6B7280]">{note.length}/300</span>
        </label>
      ) : null}
      {nudge ? (
        <span className="mt-3 block rounded-[12px] bg-[#FFF7ED] p-3 text-[13px] text-[#9A3412]" data-testid="cancel-nudge">
          Before you cancel: a later collection date or a Fixed Price Job (you set your own price) often gets more offers. You can change the date with Edit job.
          <button type="button" onClick={onEdit} data-testid="cancel-edit-instead"
            className="mt-2 block rounded-full border border-[#E5E7EB] bg-white px-4 py-2 text-[13px] font-semibold text-[#111111] hover:bg-[#F4F4F4]">
            Edit job instead
          </button>
        </span>
      ) : null}
    </>
  );
}
