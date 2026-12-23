import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Lock, AlertTriangle, Star } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui-portal/Button";
import { Input } from "@/components/ui-portal/Input";
import { StatusPill } from "@/components/ui-portal/StatusPill";
import { RouteMap } from "@/components/ui-portal/RouteMap";
import { JobExtras } from "@/components/ui-portal/JobExtras";
import { AcceptanceInfo } from "@/components/ui-portal/AcceptanceInfo";
import { PhotoGallery } from "@/components/ui-portal/PhotoUpload";
import { ConfirmModal } from "@/components/ui-portal/ConfirmModal";
import { JobPhotoGallery } from "@/components/ui-portal/JobPhotos";
import { JobInfoChips } from "@/components/ui-portal/EditJobModal";
import { JobFacts } from "@/components/ui-portal/JobFacts";
import { jobPrice } from "@/lib/jobDisplay";
import { BidChat, BidChatButton } from "@/components/ui-portal/BidChat";

export default function DriverJobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(false);
  const [bidAmount, setBidAmount] = useState("");
  const [bidMsg, setBidMsg] = useState("");
  const [eta, setEta] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [err, setErr] = useState(null);
  const [fee, setFee] = useState(null);
  const [myBid, setMyBid] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const [match, setMatch] = useState(null);
  const [vehicleOk, setVehicleOk] = useState(false);
  const [chatThread, setChatThread] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [jobBids, setJobBids] = useState(null);

  const load = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    try {
      const j = await api(`/jobs/${id}`);
      setJob(j);
      if (user?.role === "driver" && j?.pricing_type === "bidding" && j?.status === "posted") setJobBids(await api(`/jobs/${id}/bids`).catch(() => null));
      if (user?.role === "driver") setMyBid((await api(`/jobs/${id}/my-bid`).catch(() => null))?.bid || null);
      if (user?.role === "driver") setMatch(await api(`/jobs/${id}/vehicle-match`).catch(() => null));
      if (user?.role === "driver") setChatThread(((await api(`/jobs/${id}/bid-chats`).catch(() => [])) || [])[0] || null);
    } finally {
      setLoading(false);
    }
  }, [id, user?.role]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const dc = Number(bidAmount) || Number(job?.fixed_price);
    if (!dc || Number.isNaN(dc) || dc <= 0) {
      setFee(null);
      return;
    }
    let cancelled = false;
    const t = setTimeout(async () => {
      try {
        const r = await api(`/booking-fees/preview?driver_charge=${dc}`);
        if (!cancelled) setFee(r);
      } catch {
        if (!cancelled) setFee(null);
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [bidAmount, job?.fixed_price]);

  const accept = async () => {
    setErr(null);
    setSubmitting(true);
    try {
      await api(`/jobs/${id}/accept`, { method: "POST" });
      navigate("/driver/my-jobs", { replace: true });
    } catch (e) {
      setErr(e?.message || "Could not accept job");
    } finally {
      setSubmitting(false);
    }
  };

  const release = async () => {
    if (!window.confirm("Release this job? The customer hasn't paid yet. The job goes back on the marketplace and you won't be able to take it again.")) return;
    setErr(null);
    setSubmitting(true);
    try {
      await api(`/driver/jobs/${id}/release`, { method: "POST" });
      navigate("/driver/my-jobs", { replace: true });
    } catch (e) {
      setErr(e?.message || "Could not release this job");
    } finally {
      setSubmitting(false);
    }
  };

  const withdrawBid = async () => {
    setErr(null);
    setSubmitting(true);
    try {
      await api(`/bids/${myBid.id}/withdraw`, { method: "POST" });
      setConfirm(null);
      await load();
    } catch (e) {
      setConfirm(null);
      setErr(e?.message || "Could not withdraw bid");
    } finally {
      setSubmitting(false);
    }
  };

  const needsVehicleTick = Boolean(match?.allowed && match?.warning);
  const submitBid = async () => {
    setErr(null);
    if (!bidAmount) return;
    setConfirm(null);
    setSubmitting(true);
    try {
      await api(`/jobs/${id}/bids`, {
        method: "POST",
        body: {
          amount: Number(bidAmount),
          message: bidMsg || undefined,
          eta_hours: eta ? Number(eta) : undefined,
          vehicle_warning_confirmed: needsVehicleTick ? vehicleOk : undefined,
        },
      });
      navigate("/driver/my-jobs", { replace: true });
    } catch (e) {
      setErr(e?.message || "Could not place bid");
    } finally {
      setSubmitting(false);
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-white px-4 pt-6 md:px-8" data-testid="driver-job-detail">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F4]"
          aria-label="Back"
          data-testid="driver-job-back"
        >
          <ChevronLeft className="h-5 w-5 text-[#111111]" />
        </button>
        <p className="mt-6 text-[13px] text-[#6B7280]">
          {loading ? "Loading job…" : "Job not found."}
        </p>
      </div>
    );
  }

  const pendingApproval = user?.status === "pending";
  const bidding = job.pricing_type === "bidding";
  const price = jobPrice(job);

  return (
    <div className="min-h-screen bg-white pb-6" data-testid="driver-job-detail">
      <header className="flex items-center gap-3 px-4 pt-6 md:px-8">
        <button
          type="button"
          onClick={() => navigate(-1)}
          data-testid="driver-job-back"
          aria-label="Back"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F4F4] hover:bg-[#E5E7EB]"
        >
          <ChevronLeft className="h-5 w-5 text-[#111111]" />
        </button>
        <h1 className="flex-1 text-[20px] font-bold text-[#111111]">Job Details</h1>
        <StatusPill status={job.status} />
      </header>

      <div className="mx-auto max-w-[720px] space-y-3 px-4 pt-4 md:px-8">
        <h2 className="text-[26px] font-bold tracking-tight text-[#111111]">{job.title}</h2>
        <p className="text-[13px] capitalize text-[#6B7280]">
          {(job.category || "").replace(/_/g, " ")}
        </p>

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

        {job.handover ? (
        <div className="rounded-[12px] border border-amber-200 bg-amber-50 p-3 text-[13px] text-amber-900" data-testid="driver-job-handover-banner">
          <p className="font-semibold">Handover collection – collect items from the previous driver at this location</p>
          {job.handover.location?.address ? <p className="mt-0.5">{job.handover.location.address}</p> : null}
        </div>
        ) : null}

        <div className="space-y-3 rounded-[12px] bg-[#F9FAFB] p-4">
          <RouteRow color="#16A34A" label="Pickup town" value={job.pickup_town} />
          <RouteRow color="#D62828" label="Dropoff town" value={job.dropoff_town} />
          <div className="border-t border-[#E5E7EB] pt-2 text-[13px] capitalize text-[#6B7280]">
            {job.distance_miles} mi · {job.weight_kg ? `${job.weight_kg}kg` : "Weight not specified"}
          </div>
        </div>

        <JobFacts job={job} access />

        <div className="rounded-[12px] border border-[#E5E7EB] p-4">
          <p className="text-[11px] font-bold uppercase tracking-[1px] text-[#6B7280]">
            Description
          </p>
          <p className="mt-1 text-[14px] leading-relaxed text-[#111111]">
            {job.description || "—"}
          </p>
        </div>

        <AcceptanceInfo job={job} testIdPrefix="driver-jobdetail-accept" />

        <JobExtras job={job} />
        <JobInfoChips job={job} />
        <JobPhotoGallery jobId={job.id} testId="driver-job-stored-photos" />

        {Array.isArray(job.photos) && job.photos.length > 0 && (
          <div className="rounded-[12px] border border-[#E5E7EB] p-4">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[1px] text-[#6B7280]">
              Customer photos
            </p>
            <PhotoGallery photos={job.photos} testId="driver-job-photos" />
          </div>
        )}

        <div className="flex items-center justify-between rounded-[12px] bg-[#111111] p-4 text-white">
          <div>
            <p className="text-[13px] text-white/70">
              {price.label === "Fixed" ? "Fixed price" : price.label === "Max" ? "Max budget" : price.label}
            </p>
            <p className="mt-0.5 text-[28px] font-bold tracking-tight">
              {price.text}
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-2 rounded-[10px] bg-[#F9FAFB] p-3"
          data-testid="lock-notice"
        >
          <Lock className="h-4 w-4 text-[#6B7280]" />
          <p className="text-[13px] text-[#6B7280]">
            Customer details unlock after they pay the deposit.
          </p>
        </div>

        {pendingApproval && (
          <div
            className="flex items-center gap-2 rounded-[10px] border border-[#FDE68A] bg-[#FFFBEB] p-3"
            data-testid="pending-approval-warning"
          >
            <AlertTriangle className="h-5 w-5 text-[#F59E0B]" />
            <p className="text-[13px] text-[#78350F]">
              Approval required. Upload documents to accept jobs.
            </p>
          </div>
        )}

        {!pendingApproval && job.status === "posted" && match && !match.allowed ? (
          <p className="rounded-[12px] bg-[#FEF2F2] p-4 text-[14px] font-semibold text-[#991B1B]" data-testid="driver-vehicle-mismatch">{match.message}</p>
        ) : null}
        {!pendingApproval && job.status === "posted" && bidding && match?.warning ? (
          <div className="space-y-2">
            <p className="rounded-[12px] bg-[#FEF3C7] p-3 text-[13px] font-semibold text-[#92400E]" data-testid="driver-vehicle-warning">{match.warning}</p>
            {match.allowed ? (
              <label className="flex cursor-pointer items-center gap-2 text-[14px] font-semibold text-[#111111]">
                <input type="checkbox" checked={vehicleOk} onChange={(e) => setVehicleOk(e.target.checked)}
                  className="h-4 w-4 accent-[#111111]" data-testid="driver-vehicle-confirm-checkbox" />
                My vehicle can safely and legally carry this job
              </label>
            ) : null}
          </div>
        ) : null}
        {!pendingApproval && job.status === "posted" && bidding && jobBids ? <JobBidsList bids={jobBids} /> : null}
        {!pendingApproval && job.status === "posted" && bidding && (!match || match.allowed) && (
          <div
            className="space-y-3 rounded-[12px] border border-[#E5E7EB] p-4"
            data-testid="bid-box"
          >
            {myBid ? (
              <div className="flex items-center justify-between gap-2 rounded-[10px] bg-[#F9FAFB] p-3" data-testid="driver-current-bid">
                <p className="text-[14px] font-semibold text-[#111111]">
                  Your bid: £{Number(myBid.amount).toFixed(2)}
                  {myBid.job_changed_after_bid ? <span className="ml-2 text-[12px] font-semibold text-[#92400E]" data-testid="driver-bid-job-changed">Job details changed after this bid</span> : null}
                </p>
                <button
                  type="button"
                  onClick={() => setConfirm("withdraw")}
                  data-testid="driver-withdraw-bid"
                  className="text-[13px] font-semibold text-[#DC2626] hover:underline"
                >
                  Withdraw bid
                </button>
              </div>
            ) : null}
            <div>
              <h3 className="text-[18px] font-bold text-[#111111]">Enter Your Bid</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#6B7280]">
                This is what you&apos;ll receive after the delivery. Cargo
                One&apos;s booking fee is added on top.
              </p>
            </div>
            <Input
              label="Your bid (£)"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              placeholder="150"
              inputMode="decimal"
              testID="driver-bid-amount"
            />
            {fee && (
              <div className="space-y-2 rounded-[10px] bg-[#F9FAFB] p-3" data-testid="bid-breakdown">
                <BreakRow label="Your Bid" value={`£${fee.driver_charge.toFixed(2)}`} strong />
                <BreakRow label="Cargo One Booking Fee" value={`£${fee.booking_fee.toFixed(2)}`} accent="#D62828" />
                <div className="my-1 border-t border-[#E5E7EB]" />
                <BreakRow label="Customer Pays" value={`£${fee.customer_total.toFixed(2)}`} big />
              </div>
            )}
            <Input
              label="ETA (hours, optional)"
              value={eta}
              onChange={(e) => setEta(e.target.value)}
              placeholder="24"
              inputMode="numeric"
              testID="driver-bid-eta"
            />
            <label className="block">
              <span className="mb-1 block text-[13px] font-semibold text-[#111111]">
                Message (optional)
              </span>
              <textarea
                rows={3}
                value={bidMsg}
                onChange={(e) => setBidMsg(e.target.value)}
                placeholder="Add a message to the customer"
                data-testid="driver-bid-message"
                className="w-full resize-none rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-[14px] outline-none focus:border-[#111111]"
              />
            </label>
            {err ? (
              <p className="text-[13px] text-[#DC2626]" data-testid="bid-error">
                {err}
              </p>
            ) : null}
            <Button
              title={myBid ? "Update your bid" : "Place Bid"}
              loading={submitting}
              onClick={myBid ? () => bidAmount && setConfirm("replace") : submitBid}
              disabled={needsVehicleTick && !vehicleOk}
              testID="driver-bid-submit"
            />
            {needsVehicleTick && !vehicleOk ? (
              <p className="text-[12px] text-[#6B7280]" data-testid="driver-vehicle-confirm-note">Tick the box above to place your bid.</p>
            ) : null}
          </div>
        )}
        {confirm === "replace" && myBid ? (
          <ConfirmModal
            testId="driver-replace-bid-modal"
            body={`This replaces your current bid of £${Number(myBid.amount).toFixed(2)}.`}
            confirmLabel="Replace bid"
            cancelLabel="Cancel"
            busy={submitting}
            onConfirm={submitBid}
            onCancel={() => setConfirm(null)}
          />
        ) : null}
        {confirm === "withdraw" && myBid ? (
          <ConfirmModal
            testId="driver-withdraw-bid-modal"
            body="Withdraw this bid? The customer will no longer see it."
            confirmLabel="Withdraw"
            cancelLabel="Keep bid"
            busy={submitting}
            onConfirm={withdrawBid}
            onCancel={() => setConfirm(null)}
          />
        ) : null}

        {bidding && (myBid || chatThread) ? (
          <div data-testid="driver-bid-chat-entry">
            <BidChatButton label="View replies" unread={chatThread?.unread || 0} onClick={() => setChatOpen(true)} testID="driver-view-replies" />
          </div>
        ) : null}
        {chatOpen ? (
          <BidChat
            threadId={chatThread?.id}
            jobId={id}
            title={job.title}
            onClose={() => { setChatOpen(false); load(); }}
          />
        ) : null}

        {job.status === "accepted" && user?.id && job.assigned_driver_id === user.id && (
          <div className="space-y-3" data-testid="driver-awaiting-deposit-box">
            <div className="rounded-[12px] bg-[#F9FAFB] p-4 text-[13px] text-[#374151]">
              <p className="font-semibold text-[#111111]">Waiting for the customer&apos;s deposit</p>
              <p className="mt-1">You&apos;ll get contact details once they pay. If you can&apos;t do this job, release it now.</p>
            </div>
            {err ? <p className="text-[13px] text-[#DC2626]" data-testid="release-error">{err}</p> : null}
            <button
              type="button"
              disabled={submitting}
              onClick={release}
              data-testid="driver-release-job"
              className="w-full rounded-[12px] border border-[#E5E7EB] py-3 text-[13px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2] disabled:opacity-60"
            >
              {submitting ? "Releasing…" : "Release job"}
            </button>
          </div>
        )}

        {!pendingApproval && job.status === "posted" && !bidding && (
          <div className="space-y-3">
            <div
              className="space-y-2 rounded-[12px] bg-[#F9FAFB] p-4"
              data-testid="accept-fixed-box"
            >
              <BreakRow
                label="You'll receive"
                value={`£${Number(job.fixed_price).toFixed(2)}`}
                big
              />
              {fee && (
                <>
                  <BreakRow
                    label="Cargo One Booking Fee (customer pays)"
                    value={`£${fee.booking_fee.toFixed(2)}`}
                    accent="#D62828"
                  />
                  <div className="my-1 border-t border-[#E5E7EB]" />
                  <BreakRow
                    label="Customer pays total"
                    value={`£${fee.customer_total.toFixed(2)}`}
                    strong
                  />
                </>
              )}
            </div>
            {err ? (
              <p className="text-[13px] text-[#DC2626]" data-testid="accept-error">
                {err}
              </p>
            ) : null}
            <Button
              title={`Accept — Earn £${Number(job.fixed_price).toFixed(2)}`}
              loading={submitting}
              onClick={accept}
              testID="driver-accept-fixed"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function RouteRow({ color, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: color }} />
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-[0.6px] text-[#6B7280]">
          {label}
        </p>
        <p className="text-[15px] font-semibold text-[#111111]">{value}</p>
      </div>
    </div>
  );
}

function BreakRow({ label, value, strong, big, accent }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[13px] text-[#6B7280]">{label}</span>
      <span
        className={
          big
            ? "text-[20px] font-bold text-[#16A34A]"
            : strong
            ? "text-[16px] font-bold text-[#111111]"
            : "text-[14px] font-semibold"
        }
        style={{ color: accent }}
      >
        {value}
      </span>
    </div>
  );
}

function JobBidsList({ bids }) {
  return (
    <div className="space-y-2 rounded-[12px] border border-[#E5E7EB] p-4" data-testid="driver-job-bids">
      <p className="text-[15px] font-bold text-[#111111]">Bids on this job ({bids.length})</p>
      {bids.length === 0 ? (
        <p className="text-[13px] text-[#6B7280]" data-testid="driver-job-bids-empty">No bids yet – be the first.</p>
      ) : bids.map((b, i) => (
        <div key={`${b.first_name}-${b.created_at}-${i}`} className="flex items-center gap-3 rounded-[10px] bg-[#F9FAFB] p-3" data-testid={`driver-job-bid-row-${i}`}>
          {b.driver_photo ? (
            <img src={b.driver_photo} alt="" className="h-10 w-10 rounded-full object-cover" />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5E7EB] text-[14px] font-bold text-[#111111]">{(b.first_name || "D")[0].toUpperCase()}</div>
          )}
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold text-[#111111]">
              {b.first_name}
              {b.is_mine ? <span className="ml-2 rounded-full bg-[#111111] px-2 py-0.5 text-[11px] font-bold text-white" data-testid="driver-job-bid-mine">Your bid</span> : null}
            </p>
            <p className="flex items-center gap-1 text-[12px] text-[#6B7280]">
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {Number(b.driver_rating || 0).toFixed(1)} ({b.driver_review_count || 0}) · {b.total_jobs || 0} jobs completed
            </p>
          </div>
          <p className="text-[15px] font-bold text-[#111111]">£{Number(b.amount).toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
}
