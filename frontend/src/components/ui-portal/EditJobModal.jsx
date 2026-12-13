import React, { useState } from "react";
import { X } from "lucide-react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui-portal/Button";
import { AddressAutocomplete } from "@/components/ui-portal/AddressAutocomplete";
import { JobPhotoGallery, JobPhotoUploader } from "@/components/ui-portal/JobPhotos";

const LOCKED_MSG = "To change the route, size or vehicle, please post a new job.";
const NOTES_MAX = 1000;
const kindOf = (job) => (job.service_timing === "asap" ? "asap" : job.pricing_type === "fixed" ? "fixed" : "bid");
const fmt = (iso) => (iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");
export const canEditJob = (job) => job && job.status === "posted" && !job.assigned_driver_id && !job.deleted_at;

/** Specialist / wide-load chips, notes for drivers and the "Edited" stamp. */
export function JobInfoChips({ job }) {
  const sp = job?.specialist;
  if (!sp && !job?.driver_notes && !job?.edited_at) return null;
  return (
    <div className="space-y-2" data-testid="job-info-chips">
      {sp ? (
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-[#FEF3C7] px-3 py-1 text-[12px] font-semibold text-[#92400E]" data-testid="job-specialist-chip">
            Specialist vehicle needed: {sp.vehicle_label}
          </span>
          {sp.wide_load ? <span className="rounded-full bg-[#FEE2E2] px-3 py-1 text-[12px] font-semibold text-[#991B1B]" data-testid="job-wide-load-chip">Wide load</span> : null}
        </div>
      ) : null}
      {job.driver_notes ? (
        <div className="rounded-[12px] border border-[#E5E7EB] p-3" data-testid="job-driver-notes">
          <p className="text-[11px] font-bold uppercase tracking-[1px] text-[#6B7280]">Notes for drivers</p>
          <p className="mt-1 whitespace-pre-line text-[14px] text-[#111111]">{job.driver_notes}</p>
        </div>
      ) : null}
      {job.edited_at ? <p className="text-[12px] text-[#6B7280]" data-testid="job-edited-stamp">Edited {fmt(job.edited_at)}</p> : null}
    </div>
  );
}

const num = (v) => (v === "" || v == null ? null : Number(v));

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[13px] font-semibold text-[#111111]">{label}</span>
      {children}
    </label>
  );
}
const inputCls = "w-full rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px]";

function addrChanges(side, a) {
  return {
    [`${side}_address`]: a.formatted_address, [`${side}_town`]: a.town || a.formatted_address.split(",").pop()?.trim() || "",
    [`${side}_lat`]: a.lat, [`${side}_lng`]: a.lng, [`${side}_postcode`]: a.postcode || null,
    [`${side}_region`]: a.region || null, [`${side}_country`]: a.country || null,
    [`${side}_country_code`]: a.country_code || null, [`${side}_place_id`]: a.place_id || null,
  };
}

function EditJobModal({ job, admin, onClose, onSaved }) {
  const kind = kindOf(job);
  const [f, setF] = useState({
    title: job.title || "", description: job.description || "", driver_notes: job.driver_notes || "",
    weight_kg: job.weight_kg ?? "", item_count: job.item_count ?? "",
    l: job.dimensions_l_m ?? "", w: job.dimensions_w_m ?? "", h: job.dimensions_h_m ?? "",
    collection_date: job.collection_date || "", delivery_date: job.delivery_date || "",
    pickup_floor: job.access?.pickup_floor ?? "", dropoff_floor: job.access?.dropoff_floor ?? "",
    pickup_lift: !!job.access?.pickup_lift, dropoff_lift: !!job.access?.dropoff_lift, parking: job.access?.parking || "",
  });
  const [pickup, setPickup] = useState(null);
  const [dropoff, setDropoff] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const [photoKey, setPhotoKey] = useState(0);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  const save = async () => {
    const c = { driver_notes: f.driver_notes.trim() || null };
    if (kind !== "asap") {
      c.description = f.description;
      c.collection_date = f.collection_date;
      c.delivery_date = f.delivery_date;
      const acc = { pickup_floor: num(f.pickup_floor), dropoff_floor: num(f.dropoff_floor), pickup_lift: f.pickup_lift, dropoff_lift: f.dropoff_lift, parking: f.parking || null };
      if (job.access || Object.values(acc).some(Boolean)) c.access = acc;
    }
    if (kind === "bid") {
      Object.assign(c, { title: f.title, weight_kg: num(f.weight_kg), item_count: num(f.item_count), dimensions_l_m: num(f.l), dimensions_w_m: num(f.w), dimensions_h_m: num(f.h) });
      if (pickup) Object.assign(c, addrChanges("pickup", pickup));
      if (dropoff) Object.assign(c, addrChanges("dropoff", dropoff));
    }
    const changes = Object.fromEntries(Object.entries(c).filter(([k, v]) => JSON.stringify(job[k] ?? null) !== JSON.stringify(v ?? null)));
    setBusy(true); setErr(null);
    try {
      const out = await api(admin ? `/admin/jobs/${job.id}` : `/jobs/${job.id}`, { method: "PATCH", body: { changes } });
      onSaved(out);
    } catch (e) { setErr(e?.message || "Could not save changes"); } finally { setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center" data-testid="edit-job-modal">
      <div className="flex max-h-[92vh] w-full flex-col overflow-hidden bg-white sm:max-w-[560px] sm:rounded-[20px]">
        <header className="flex items-center justify-between border-b border-[#E5E7EB] px-4 py-3">
          <h2 className="text-[18px] font-bold text-[#111111]">Edit job</h2>
          <button type="button" onClick={onClose} aria-label="Close" data-testid="edit-job-close"><X className="h-5 w-5" /></button>
        </header>
        <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
          {kind === "fixed" ? <p className="rounded-[10px] bg-[#F4F4F4] p-3 text-[13px]" data-testid="edit-job-locked-msg">{LOCKED_MSG}</p> : null}
          {kind === "asap" ? <p className="rounded-[10px] bg-[#F4F4F4] p-3 text-[13px]" data-testid="edit-job-asap-msg">ASAP jobs: you can change the notes for drivers and photos.</p> : null}
          {kind === "bid" ? <Field label="Title"><input className={inputCls} value={f.title} onChange={set("title")} data-testid="edit-job-title" /></Field> : null}
          {kind !== "asap" ? <Field label="Description"><textarea rows={3} className={inputCls} value={f.description} onChange={set("description")} data-testid="edit-job-description" /></Field> : null}
          <Field label={`Notes for drivers (optional, ${f.driver_notes.length}/${NOTES_MAX})`}>
            <textarea rows={3} maxLength={NOTES_MAX} className={inputCls} value={f.driver_notes} onChange={set("driver_notes")} data-testid="edit-job-driver-notes" />
          </Field>
          {kind === "bid" ? (
            <>
              <AddressAutocomplete label={`Pickup address (now: ${job.pickup_address || job.pickup_town})`} value={pickup} placeholder="Search to change" onSelect={setPickup} testID="edit-job-pickup" />
              <AddressAutocomplete label={`Delivery address (now: ${job.dropoff_address || job.dropoff_town})`} value={dropoff} placeholder="Search to change" onSelect={setDropoff} testID="edit-job-dropoff" />
              <div className="grid grid-cols-2 gap-2">
                <Field label="Weight (kg, up to 44,000)"><input className={inputCls} inputMode="decimal" value={f.weight_kg} onChange={set("weight_kg")} data-testid="edit-job-weight" /></Field>
                <Field label="Quantity"><input className={inputCls} inputMode="numeric" value={f.item_count} onChange={set("item_count")} data-testid="edit-job-quantity" /></Field>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <Field label="Length (m, ≤25)"><input className={inputCls} inputMode="decimal" value={f.l} onChange={set("l")} data-testid="edit-job-length" /></Field>
                <Field label="Width (m, ≤5)"><input className={inputCls} inputMode="decimal" value={f.w} onChange={set("w")} data-testid="edit-job-width" /></Field>
                <Field label="Height (m, ≤5)"><input className={inputCls} inputMode="decimal" value={f.h} onChange={set("h")} data-testid="edit-job-height" /></Field>
              </div>
            </>
          ) : null}
          {kind !== "asap" ? (
            <>
              <div className="grid grid-cols-2 gap-2">
                <Field label="Collection date"><input type="date" className={inputCls} value={(f.collection_date || "").slice(0, 10)} onChange={set("collection_date")} data-testid="edit-job-collection-date" /></Field>
                <Field label="Delivery date"><input type="date" className={inputCls} value={(f.delivery_date || "").slice(0, 10)} onChange={set("delivery_date")} data-testid="edit-job-delivery-date" /></Field>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[13px]">
                <Field label="Pickup floor"><input className={inputCls} inputMode="numeric" value={f.pickup_floor} onChange={set("pickup_floor")} data-testid="edit-job-pickup-floor" /></Field>
                <Field label="Delivery floor"><input className={inputCls} inputMode="numeric" value={f.dropoff_floor} onChange={set("dropoff_floor")} data-testid="edit-job-dropoff-floor" /></Field>
                <label className="flex items-center gap-2"><input type="checkbox" checked={f.pickup_lift} onChange={set("pickup_lift")} data-testid="edit-job-pickup-lift" /> Lift at pickup</label>
                <label className="flex items-center gap-2"><input type="checkbox" checked={f.dropoff_lift} onChange={set("dropoff_lift")} data-testid="edit-job-dropoff-lift" /> Lift at delivery</label>
              </div>
              <Field label="Parking"><input className={inputCls} value={f.parking} onChange={set("parking")} data-testid="edit-job-parking" /></Field>
            </>
          ) : null}
          <div>
            <p className="mb-1 text-[13px] font-semibold text-[#111111]">Photos</p>
            <JobPhotoGallery jobId={job.id} canDelete reloadKey={photoKey} testId="edit-job-photos" />
            <div className="mt-2"><JobPhotoUploader jobId={job.id} onUploaded={() => setPhotoKey((k) => k + 1)} testId="edit-job-photo-uploader" /></div>
          </div>
          {err ? <p className="text-[13px] font-semibold text-[#DC2626]" data-testid="edit-job-error">{err}</p> : null}
        </div>
        <footer className="flex gap-2 border-t border-[#E5E7EB] p-3">
          <Button title="Cancel" variant="ghost" fullWidth={false} onClick={onClose} testID="edit-job-cancel" />
          <Button title="Save changes" variant="primary" loading={busy} onClick={save} testID="edit-job-save" />
        </footer>
      </div>
    </div>
  );
}

export function EditJobButton({ job, admin, onSaved }) {
  const [open, setOpen] = useState(false);
  if (!canEditJob(job)) return null;
  return (
    <>
      <button type="button" onClick={(e) => { e.stopPropagation(); setOpen(true); }} data-testid="edit-job-button"
        className="rounded-full border border-[#E5E7EB] px-4 py-2 text-[13px] font-semibold text-[#111111] hover:bg-[#F4F4F4]">
        Edit job
      </button>
      {open ? <EditJobModal job={job} admin={admin} onClose={() => { setOpen(false); onSaved(null); }} onSaved={(j) => { setOpen(false); onSaved(j); }} /> : null}
    </>
  );
}
