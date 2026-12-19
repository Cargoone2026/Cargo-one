import React, { useCallback, useEffect, useState } from "react";
import { Megaphone, X } from "lucide-react";
import { api } from "@/lib/api";

const TITLE_MAX = 60;
const BODY_MAX = 200;
const EMAIL_MAX = 1500;
const DEFAULT_TITLE = "New jobs can come in any time";
const DEFAULT_BODY = "Keep CargoOne notifications on and stay online in live mode. ASAP jobs go to the first suitable driver who accepts. On Bid Jobs, place your own price. – CargoOne Team";
const GROUPS = [
  { key: "approved_drivers", label: "Approved drivers" },
  { key: "drivers_in_review", label: "Drivers in review" },
  { key: "drivers_no_documents", label: "Drivers with no documents" },
  { key: "customers", label: "Customers" },
];
const groupLabel = (key) => GROUPS.find((g) => g.key === key)?.label || "Approved drivers";

const fmtDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

function Counter({ value, max, testid }) {
  return <span data-testid={testid} className={`text-[11px] ${value.length > max ? "text-[#B91C1C]" : "text-[#6B7280]"}`}>{value.length}/{max}</span>;
}

function AudiencePicker({ value, onChange, counts }) {
  return (
    <fieldset className="mt-4 space-y-2" data-testid="announcement-audience">
      <legend className="text-[12px] font-semibold text-[#111111]">Who should get it?</legend>
      {GROUPS.map((g) => {
        const c = counts?.[g.key];
        return (
          <label key={g.key} data-testid={`announcement-audience-${g.key}`} className={`flex cursor-pointer items-start gap-2 rounded-[10px] border px-3 py-2 ${value === g.key ? "border-[#DC2626] bg-[#FEF2F2]" : "border-[#E5E7EB]"}`}>
            <input type="radio" name="audience" checked={value === g.key} onChange={() => onChange(g.key)} className="mt-1" />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-semibold text-[#111111]">{g.label}</span>
              <span className="block text-[12px] text-[#6B7280]" data-testid={`announcement-counts-${g.key}`}>
                {c ? `${c.recipients} people · ${c.with_push_token} with app notifications · ${c.with_email} by email · ${c.opted_out} opted out` : "Counting…"}
              </span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}

function Field({ label, value, max, onChange, rows, testid, hint }) {
  const Tag = rows ? "textarea" : "input";
  return (
    <>
      <label className="mt-3 flex items-center justify-between text-[12px] font-semibold text-[#111111]">{label} <Counter value={value} max={max} testid={`${testid}-count`} /></label>
      <Tag value={value} maxLength={max} rows={rows} placeholder={hint} onChange={(e) => onChange(e.target.value)} data-testid={`${testid}-input`} className="mt-1 w-full rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px]" />
    </>
  );
}

function RecentList({ items }) {
  if (!items.length) return <p className="text-[12px] text-[#6B7280]" data-testid="announcements-empty">No messages sent yet.</p>;
  return (
    <ul className="divide-y divide-[#F1F1F1]" data-testid="announcements-recent">
      {items.map((a) => (
        <li key={a.id} className="py-2 text-[12px]" data-testid={`announcement-row-${a.id}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="min-w-0 flex-1 truncate font-semibold text-[#111111]">{a.title}</span>
            <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${a.status === "done" ? "bg-[#DCFCE7] text-[#166534]" : "bg-[#FEF3C7] text-[#92400E]"}`} data-testid={`announcement-status-${a.id}`}>
              {a.status === "done" ? "Done" : "Sending"}
            </span>
          </div>
          <p className="mt-0.5 text-[#6B7280]">
            {fmtDate(a.created_at)} · {a.test ? "Test to me" : groupLabel(a.audience)}
          </p>
          <p className="mt-0.5 text-[#374151]" data-testid={`announcement-counts-row-${a.id}`}>
            {a.recipients} {a.recipients === 1 ? "recipient" : "recipients"} · {a.pushed ?? 0} app notifications delivered · {a.emailed ?? 0} emails sent · {a.failed ?? 0} failed
          </p>
        </li>
      ))}
    </ul>
  );
}

function ConfirmBox({ count, group, busy, onCancel, onSend }) {
  return (
    <div className="mt-3 rounded-[12px] border border-[#FECACA] bg-[#FEF2F2] p-3" data-testid="announcement-confirm">
      <p className="text-[13px] font-semibold text-[#991B1B]">Send to {count} {group.toLowerCase()}? This can&apos;t be undone.</p>
      <div className="mt-2 flex justify-end gap-2">
        <button type="button" onClick={onCancel} data-testid="announcement-confirm-cancel" className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[12px] font-semibold">Cancel</button>
        <button type="button" onClick={onSend} disabled={busy} data-testid="announcement-confirm-send" className="rounded-full bg-[#DC2626] px-3 py-1.5 text-[12px] font-semibold text-white disabled:opacity-50">{busy ? "Sending…" : "Send"}</button>
      </div>
    </div>
  );
}

function useRecent() {
  const [recent, setRecent] = useState([]);
  const load = useCallback(() => api("/admin/driver-announcements").then(setRecent).catch(() => {}), []);
  useEffect(() => { load(); }, [load]);
  const sending = recent.some((a) => a.status !== "done");
  useEffect(() => {
    if (!sending) return undefined;
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
  }, [sending, load]);
  return [recent, load];
}

function AnnouncementModal({ onClose }) {
  const [audience, setAudience] = useState("approved_drivers");
  const [title, setTitle] = useState(DEFAULT_TITLE);
  const [body, setBody] = useState(DEFAULT_BODY);
  const [emailBody, setEmailBody] = useState("");
  const [sendPush, setSendPush] = useState(true);
  const [sendEmail, setSendEmail] = useState(false);
  const [counts, setCounts] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const [note, setNote] = useState(null);
  const [recent, loadRecent] = useRecent();

  useEffect(() => { api("/admin/driver-announcements/audiences").then(setCounts).catch(() => {}); }, []);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  useEffect(() => { setConfirm(false); }, [audience, title, body, emailBody, sendPush, sendEmail]);

  const payload = { audience, title: title.trim(), body: body.trim(), email_body: emailBody.trim() || null, send_push: sendPush, send_email: sendEmail };
  const valid = payload.title && payload.body && payload.title.length <= TITLE_MAX && payload.body.length <= BODY_MAX && emailBody.length <= EMAIL_MAX && (sendPush || sendEmail);
  const n = counts?.[audience]?.recipients ?? 0;

  const run = async (fn) => {
    setBusy(true); setErr(null); setNote(null);
    try { await fn(); } catch (e) { setErr(e?.message || "Something went wrong"); } finally { setBusy(false); }
  };
  const doTest = () => run(async () => {
    const r = await api("/admin/driver-announcements/test", { method: "POST", body: payload });
    setNote(`Test sent to you: ${r.pushed} app notifications delivered, ${r.emailed} emails sent, ${r.failed} failed.`);
    loadRecent();
  });
  const doSend = () => run(async () => {
    try {
      const r = await api("/admin/driver-announcements/send", { method: "POST", body: payload });
      setNote(`Sending to ${r.queued} ${groupLabel(audience).toLowerCase()} now.`); setConfirm(false); loadRecent();
    } catch (e) { setConfirm(false); throw e; }
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()} data-testid="announcement-modal">
      <div className="max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-t-[16px] bg-white p-4 shadow-xl sm:rounded-[16px] sm:p-5" role="dialog" aria-label="Message users">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-[18px] font-bold text-[#111111]">Message users</h2>
          <button type="button" onClick={onClose} aria-label="Close" data-testid="announcement-close" className="rounded-full p-1 hover:bg-[#F4F4F4]"><X className="h-4 w-4" /></button>
        </div>
        <AudiencePicker value={audience} onChange={setAudience} counts={counts} />
        <Field label="Title" value={title} max={TITLE_MAX} onChange={setTitle} testid="announcement-title" />
        <Field label="App notification message" value={body} max={BODY_MAX} onChange={setBody} rows={3} testid="announcement-body" />
        <Field label="Email message (optional)" value={emailBody} max={EMAIL_MAX} onChange={setEmailBody} rows={5} testid="announcement-email-body" hint="Leave empty to use the app notification message." />
        <div className="mt-3 flex flex-wrap gap-4 text-[13px]">
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={sendPush} onChange={(e) => setSendPush(e.target.checked)} data-testid="announcement-push-checkbox" /> App notification</label>
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={sendEmail} onChange={(e) => setSendEmail(e.target.checked)} data-testid="announcement-email-checkbox" /> Email</label>
        </div>
        {err ? <p className="mt-3 rounded-[10px] bg-[#FEE2E2] px-3 py-2 text-[13px] font-semibold text-[#991B1B]" data-testid="announcement-error">{err}</p> : null}
        {note ? <p className="mt-3 rounded-[10px] bg-[#DCFCE7] px-3 py-2 text-[13px] font-semibold text-[#166534]" data-testid="announcement-sent">{note}</p> : null}
        {confirm ? <ConfirmBox count={n} group={groupLabel(audience)} busy={busy} onCancel={() => setConfirm(false)} onSend={doSend} /> : null}
        <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={doTest} disabled={!valid || busy} data-testid="announcement-test-button" className="rounded-full border border-[#E5E7EB] px-4 py-2 text-[13px] font-semibold disabled:opacity-50">Send test to me</button>
          <button type="button" onClick={() => setConfirm(true)} disabled={!valid || busy || confirm || !counts || n === 0} data-testid="announcement-send-button" className="rounded-full bg-[#DC2626] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-40">Send to {n} people</button>
        </div>
        <h3 className="mt-5 text-[12px] font-semibold uppercase tracking-wide text-[#6B7280]">Recent messages</h3>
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
        <Megaphone className="h-3.5 w-3.5" /> Message users
      </button>
      {open ? <AnnouncementModal onClose={() => setOpen(false)} /> : null}
    </>
  );
}
