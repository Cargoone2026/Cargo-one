import React, { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui-portal/Button";

const REASONS = ["Vehicle not suitable for this load", "Duplicate bid", "Driver asked to withdraw", "Other"];
const NOTE_MAX = 300;
const LABEL = { pending: "Active", accepted: "Accepted", rejected: "Not chosen", replaced: "Replaced", withdrawn: "Withdrawn", removed_by_admin: "Removed" };

const fmt = (iso) => (iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

function RemoveBidModal({ bid, onCancel, onRemoved }) {
  const [reason, setReason] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const valid = reason && (reason !== "Other" || note.trim()) && note.length <= NOTE_MAX;
  const submit = async () => {
    setBusy(true); setErr(null);
    try {
      onRemoved(await api(`/admin/bids/${bid.id}/remove`, { method: "POST", body: { reason, note: note.trim() || undefined } }));
    } catch (e) { setErr(e?.message || "Could not remove bid"); } finally { setBusy(false); }
  };
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4" onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) onCancel(); }} data-testid="admin-remove-bid-modal">
      <div className="w-full max-w-[420px] rounded-[16px] bg-white p-5">
        <h2 className="text-[18px] font-bold text-[#111111]">Remove bid</h2>
        <p className="mt-1 text-[13px] text-[#6B7280]">{bid.driver_name} · £{bid.amount}. No one is notified.</p>
        <label className="mt-3 block text-[13px] font-semibold text-[#111111]">Reason (required)</label>
        <select value={reason} onChange={(e) => setReason(e.target.value)} data-testid="admin-remove-bid-reason" className="mt-1 w-full rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px]">
          <option value="">Choose a reason</option>
          {REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <label className="mt-3 flex justify-between text-[13px] font-semibold text-[#111111]">
          Note {reason === "Other" ? "(required)" : "(optional)"} <span className="text-[11px] font-normal text-[#6B7280]">{note.length}/{NOTE_MAX}</span>
        </label>
        <textarea rows={3} maxLength={NOTE_MAX} value={note} onChange={(e) => setNote(e.target.value)} data-testid="admin-remove-bid-note" className="mt-1 w-full resize-none rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px]" />
        {err ? <p className="mt-2 text-[13px] text-[#DC2626]" data-testid="admin-remove-bid-error">{err}</p> : null}
        <div className="mt-4 flex gap-2">
          <Button title="Cancel" variant="ghost" fullWidth={false} onClick={onCancel} testID="admin-remove-bid-cancel" />
          <Button title="Remove bid" variant="primary" loading={busy} disabled={!valid} onClick={submit} testID="admin-remove-bid-submit" />
        </div>
      </div>
    </div>
  );
}

export function AdminBidsList({ bids: initial, jobOpen }) {
  const [bids, setBids] = useState(initial || []);
  const [removing, setRemoving] = useState(null);
  if (!bids.length) return null;
  return (
    <div data-testid="admin-job-bids">
      <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.5px] text-[#6B7280]">Bids ({bids.length})</p>
      <ul className="space-y-1">
        {bids.map((b) => {
          const st = b.display_status || b.status || "pending";
          const live = st === "pending";
          return (
            <li key={b.id} data-testid={`admin-bid-${b.id}`} className={`rounded-[8px] px-3 py-2 text-[13px] ${live || st === "accepted" ? "bg-[#F9FAFB]" : "bg-[#F9FAFB] opacity-60"}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0 flex-1 truncate">{b.driver_name || b.driver_id?.slice(0, 8)}</span>
                <span className="text-[11px] font-semibold text-[#6B7280]" data-testid={`admin-bid-status-${b.id}`}>{LABEL[st] || st}</span>
                <span className="font-semibold">£{b.amount}</span>
              </div>
              <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-[#6B7280]">
                <span>
                  {fmt(b.created_at)}
                  {st === "removed_by_admin" ? ` · Removed ${fmt(b.removed_at)} · ${b.remove_reason}${b.remove_note ? ` – ${b.remove_note}` : ""}` : ""}
                  {st === "replaced" ? ` · Replaced ${fmt(b.replaced_at)}` : ""}
                  {st === "withdrawn" ? ` · Withdrawn ${fmt(b.withdrawn_at)}` : ""}
                </span>
                {live && jobOpen ? (
                  <button type="button" onClick={(e) => { e.stopPropagation(); setRemoving(b); }} data-testid={`admin-bid-remove-${b.id}`} className="font-semibold text-[#DC2626] hover:underline">
                    Remove bid
                  </button>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      {removing ? (
        <RemoveBidModal bid={removing} onCancel={() => setRemoving(null)} onRemoved={(nb) => { setBids((xs) => xs.map((x) => (x.id === nb.id ? { ...x, ...nb } : x))); setRemoving(null); }} />
      ) : null}
    </div>
  );
}
