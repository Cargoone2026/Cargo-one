import React, { useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";
import { api } from "@/lib/api";

const TITLE_MAX = 60;
const BODY_MAX = 200;
const DEFAULT_TITLE = "New jobs can come in any time";
const DEFAULT_BODY = "Keep CargoOne notifications on and stay online in live mode. ASAP jobs go to the first suitable driver who accepts. On Bid Jobs, place your own price. – CargoOne Team";

const fmtDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

function Counter({ value, max, testid }) {
  return <span data-testid={testid} className={`text-[11px] ${value.length > max ? "text-[#B91C1C]" : "text-[#6B7280]"}`}>{value.length}/{max}</span>;
}

function RecentList({ items }) {
  if (!items.length) return <p className="text-[12px] text-[#6B7280]" data-testid="announcements-empty">No announcements sent yet.</p>;
  return (
    <ul className="divide-y divide-[#F1F1F1]" data-testid="announcements-recent">
      {items.map((a) => (
        <li key={a.id} className="flex items-center justify-between gap-3 py-1.5 text-[12px]" data-testid={`announcement-row-${a.id}`}>
          <span className="shrink-0 text-[#6B7280]">{fmtDate(a.created_at)}</span>
          <span className="min-w-0 flex-1 truncate font-semibold text-[#111111]">{a.title}</span>
          <span className="shrink-0 text-[#6B7280]">{a.recipients} drivers</span>
        </li>
      ))}
    </ul>
  );
}

function ConfirmBox({ count, busy, onCancel, onSend }) {
  return (
    <div className="mt-3 rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] p-3" data-testid="announcement-confirm">
      <p className="text-[13px] font-semibold text-[#991B1B]">Send to {count} drivers? This cannot be undone.</p>
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" onClick={onCancel} data-testid="announcement-confirm-cancel" className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12px] font-semibold">Cancel</button>
        <button type="button" onClick={onSend} disabled={busy} data-testid="announcement-confirm-send" className="rounded-full bg-[#DC2626] px-3 py-1.5 text-[12px] font-semibold text-white disabled:opacity-50">{busy ? "Sending…" : "Send"}</button>
      </div>
    </div>
  );
}

function AnnouncementModal({ onClose }) {
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [body, setBody] = useState(DEFAULT_BODY);
  const [sendPush, setSendPush] = useState(true);
  const [sendEmail, setSendEmail] = useState(false);
  const [preview, setPreview] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const [done, setDone] = useState(null);
  const [recent, setRecent] = useState([]);

  const loadRecent = () => api("/admin/driver-announcements").then(setRecent).catch(() => {});
  useEffect(() => { loadRecent(); }, []);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  useEffect(() => { setPreview(null); setConfirm(false); }, [title, body, sendPush, sendEmail]);

  const payload = { title: title.trim(), body: body.trim(), send_push: sendPush, send_email: sendEmail };
  const valid = payload.title && payload.body && payload.title.length <= TITLE_MAX && payload.body.length <= BODY_MAX && (sendPush || sendEmail);

  const run = async (fn) => {
    setBusy(true); setErr(null);
    try { await fn(); } catch (e) { setErr(e?.message || "Something went wrong"); } finally { setBusy(false); }
  };
  const doPreview = () => run(async () => setPreview(await api("/admin/driver-announcements/preview", { method: "POST", body: payload })));
  const doSend = () => run(async () => {
    try {
      const r = await api("/admin/driver-announcements/send", { method: "POST", body: payload });
      setDone(r.queued); setConfirm(false); loadRecent();
    } catch (e) { setConfirm(false); throw e; }
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()} data-testid="announcement-modal">
      <div className="max-h-[90vh] w-full max-w-[520px] overflow-y-auto rounded-[16px] bg-white p-5 shadow-xl" role="dialog" aria-label="Message approved drivers">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-[18px] font-bold text-[#111111]">Message approved drivers</h2>
          <button type="button" onClick={onClose} aria-label="Close" data-testid="announcement-close" className="rounded-full p-1 hover:bg-[#F4F4F4]"><X className="h-4 w-4" /></button>
        </div>
        <label className="mt-4 flex items-center justify-between text-[12px] font-semibold text-[#111111]">Title <Counter value={title} max={TITLE_MAX} testid="announcement-title-count" /></label>
        <input value={title} maxLength={TITLE_MAX} onChange={(e) => setTitle(e.target.value)} data-testid="announcement-title-input" className="mt-1 w-full rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px]" />
        <label className="mt-3 flex items-center justify-between text-[12px] font-semibold text-[#111111]">Message <Counter value={body} max={BODY_MAX} testid="announcement-body-count" /></label>
        <textarea value={body} maxLength={BODY_MAX} rows={4} onChange={(e) => setBody(e.target.value)} data-testid="announcement-body-input" className="mt-1 w-full rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px]" />
        <div className="mt-3 flex gap-4 text-[13px]">
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={sendPush} onChange={(e) => setSendPush(e.target.checked)} data-testid="announcement-push-checkbox" /> App notification</label>
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={sendEmail} onChange={(e) => setSendEmail(e.target.checked)} data-testid="announcement-email-checkbox" /> Email</label>
        </div>
        {preview ? (
          <p className="mt-3 rounded-[10px] bg-[#F4F4F4] px-3 py-2 text-[13px]" data-testid="announcement-preview-result">
            This will go to {preview.recipients} approved drivers ({preview.with_push_token} with the app notifications on, {preview.with_email} by email).
          </p>
        ) : null}
        {err ? <p className="mt-3 rounded-[10px] bg-[#FEE2E2] px-3 py-2 text-[13px] font-semibold text-[#991B1B]" data-testid="announcement-error">{err}</p> : null}
        {done !== null ? <p className="mt-3 rounded-[10px] bg-[#DCFCE7] px-3 py-2 text-[13px] font-semibold text-[#166534]" data-testid="announcement-sent">Sending to {done} drivers now.</p> : null}
        {confirm ? <ConfirmBox count={preview?.recipients ?? 0} busy={busy} onCancel={() => setConfirm(false)} onSend={doSend} /> : null}
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" onClick={doPreview} disabled={!valid || busy} data-testid="announcement-preview-button" className="rounded-full border border-[#E5E7EB] px-4 py-2 text-[13px] font-semibold disabled:opacity-50">Preview recipients</button>
          <button type="button" onClick={() => setConfirm(true)} disabled={!preview || !valid || busy || confirm || done !== null} data-testid="announcement-send-button" className="rounded-full bg-[#DC2626] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-40">Send now</button>
        </div>
        <h3 className="mt-5 text-[12px] font-semibold uppercase tracking-wide text-[#6B7280]">Recent announcements</h3>
        <div className="mt-1"><RecentList items={recent} /></div>
      </div>
    </div>
  );
}

export function DriverAnnouncementButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} data-testid="admin-drivers-message-approved" className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] px-3 py-1.5 text-[12px] font-semibold text-[#111111] hover:bg-[#F4F4F4]">
        <Megaphone className="h-3.5 w-3.5" /> Message approved drivers
      </button>
      {open ? <AnnouncementModal onClose={() => setOpen(false)} /> : null}
    </>
  );
}
