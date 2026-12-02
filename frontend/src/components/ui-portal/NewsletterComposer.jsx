import React, { useCallback, useEffect, useState } from "react";
import { Send, FlaskConical, Save, Loader2 } from "lucide-react";
import { api } from "@/lib/api";

const field = "w-full rounded-[10px] border border-[#E5E7EB] px-3 py-2 text-[14px] text-[#111111] focus:border-[#111111] focus:outline-none";
const btn = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold disabled:cursor-not-allowed disabled:opacity-40";

export function NewsletterComposer({ onCounts }) {
  const [draft, setDraft] = useState({ id: null, subject: "", preview_text: "", body: "" });
  const [savedDraft, setSavedDraft] = useState(null);
  const [previewHtml, setPreviewHtml] = useState("");
  const [issues, setIssues] = useState([]);
  const [counts, setCounts] = useState({ subscribed: 0, unsubscribed: 0 });
  const [busy, setBusy] = useState(null);
  const [msg, setMsg] = useState("");
  const [confirming, setConfirming] = useState(false);

  const loadIssues = useCallback(async () => {
    const r = await api("/admin/newsletter/issues").catch(() => null);
    if (r) {
      setIssues(r.issues || []);
      setCounts(r.counts || { subscribed: 0, unsubscribed: 0 });
      onCounts?.(r.counts);
    }
  }, [onCounts]);
  useEffect(() => { loadIssues(); }, [loadIssues]);

  useEffect(() => {
    const t = setTimeout(() => {
      api("/admin/newsletter/preview", { method: "POST", body: { subject: draft.subject, preview_text: draft.preview_text, body: draft.body } })
        .then((r) => setPreviewHtml(r?.html || ""))
        .catch(() => {});
    }, 400);
    return () => clearTimeout(t);
  }, [draft.subject, draft.preview_text, draft.body]);

  const dirty = !savedDraft || ["subject", "preview_text", "body"].some((k) => (savedDraft[k] || "") !== (draft[k] || "").trim());
  const testOk = savedDraft?.test_sent_at && !dirty;

  const run = async (key, fn) => {
    setBusy(key); setMsg("");
    try { await fn(); } catch (e) { setMsg(e?.message || "Something went wrong"); } finally { setBusy(null); }
  };
  const save = () => run("save", async () => {
    const r = await api("/admin/newsletter/issues", { method: "POST", body: draft });
    setSavedDraft(r); setDraft((d) => ({ ...d, id: r.id })); setMsg("Draft saved.");
    return r;
  });
  const sendTest = () => run("test", async () => {
    let cur = savedDraft;
    if (dirty) {
      cur = await api("/admin/newsletter/issues", { method: "POST", body: draft });
      setDraft((d) => ({ ...d, id: cur.id }));
    }
    const r = await api(`/admin/newsletter/issues/${cur.id}/test`, { method: "POST" });
    if (r?.ok) {
      setSavedDraft({ ...cur, test_sent_at: new Date().toISOString() });
      setMsg("Test sent to admin@cargoone.co.uk.");
    } else {
      setSavedDraft(cur);
      setMsg(r?.detail || "Test email was not sent.");
    }
  });
  const sendAll = () => run("send", async () => {
    const r = await api(`/admin/newsletter/issues/${savedDraft.id}/send`, { method: "POST" });
    setConfirming(false);
    setMsg(`Sending to ${r.queued} subscribers in the background.`);
    setDraft({ id: null, subject: "", preview_text: "", body: "" }); setSavedDraft(null);
    loadIssues();
    setTimeout(loadIssues, 5000);
  });

  return (
    <div className="mx-4 mt-3 space-y-4 md:mx-8" data-testid="newsletter-composer">
      <div className="flex flex-wrap gap-2 text-[13px]">
        <span className="rounded-full bg-[#DCFCE7] px-3 py-1 font-semibold text-[#16A34A]" data-testid="newsletter-count-subscribed">Subscribed {counts.subscribed}</span>
        <span className="rounded-full bg-[#F4F4F4] px-3 py-1 font-semibold text-[#6B7280]" data-testid="newsletter-count-unsubscribed">Unsubscribed {counts.unsubscribed}</span>
      </div>
      <div className="rounded-[12px] border border-[#E5E7EB] p-4">
        <h2 className="text-[16px] font-bold text-[#111111]">New newsletter</h2>
        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            <input className={field} placeholder="Subject" value={draft.subject} data-testid="newsletter-subject-input"
              onChange={(e) => setDraft({ ...draft, subject: e.target.value })} />
            <input className={field} placeholder="Preview text (shown in the inbox)" value={draft.preview_text} data-testid="newsletter-preview-input"
              onChange={(e) => setDraft({ ...draft, preview_text: e.target.value })} />
            <textarea className={`${field} min-h-[260px]`} value={draft.body} data-testid="newsletter-body-input"
              placeholder={"Write in plain text. Leave a blank line between paragraphs.\nLinks: https://cargoone.co.uk or [link text](https://cargoone.co.uk)"}
              onChange={(e) => setDraft({ ...draft, body: e.target.value })} />
            <div className="flex flex-wrap gap-2">
              <button type="button" className={`${btn} bg-[#F4F4F4] text-[#111111]`} onClick={save} disabled={!!busy} data-testid="newsletter-save-btn">
                {busy === "save" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save draft
              </button>
              <button type="button" className={`${btn} bg-[#111111] text-white`} onClick={sendTest} disabled={!!busy} data-testid="newsletter-test-btn">
                {busy === "test" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FlaskConical className="h-4 w-4" />} Send test to admin@cargoone.co.uk
              </button>
              <button type="button" className={`${btn} bg-[#D62828] text-white`} onClick={() => setConfirming(true)} disabled={!!busy || !testOk} data-testid="newsletter-send-all-btn">
                <Send className="h-4 w-4" /> Send to all subscribed ({counts.subscribed})
              </button>
            </div>
            {!testOk && <p className="text-[12px] text-[#6B7280]" data-testid="newsletter-test-hint">Send a test of this exact draft before sending to everyone.</p>}
            {msg && <p className="text-[13px] text-[#111111]" data-testid="newsletter-message">{msg}</p>}
          </div>
          <iframe title="Newsletter preview" sandbox="" srcDoc={previewHtml} data-testid="newsletter-preview-frame"
            className="h-[520px] w-full rounded-[10px] border border-[#E5E7EB] bg-[#f4f4f5]" />
        </div>
      </div>
      <PastIssues issues={issues} />
      {confirming && savedDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" data-testid="newsletter-confirm-dialog">
          <div className="w-full max-w-[440px] rounded-[14px] bg-white p-5">
            <h3 className="text-[17px] font-bold text-[#111111]">Send to {counts.subscribed} subscribers?</h3>
            <p className="mt-2 text-[14px] text-[#374151]">Subject: <strong>{savedDraft.subject}</strong></p>
            <p className="mt-1 text-[12px] text-[#6B7280]">Each subscriber gets their own email with their own unsubscribe link. This can't be undone.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" className={`${btn} bg-[#F4F4F4] text-[#111111]`} onClick={() => setConfirming(false)} data-testid="newsletter-confirm-cancel">Cancel</button>
              <button type="button" className={`${btn} bg-[#D62828] text-white`} onClick={sendAll} disabled={busy === "send"} data-testid="newsletter-confirm-send">
                {busy === "send" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PastIssues({ issues }) {
  const sent = issues.filter((i) => i.status !== "draft");
  if (!sent.length) return null;
  return (
    <div className="rounded-[12px] border border-[#E5E7EB] p-4" data-testid="newsletter-past-issues">
      <h2 className="text-[16px] font-bold text-[#111111]">Past issues</h2>
      <ul className="mt-2 divide-y divide-[#F4F4F4]">
        {sent.map((i) => (
          <li key={i.id} className="flex items-center justify-between gap-3 py-2 text-[13px]" data-testid={`newsletter-issue-${i.id}`}>
            <span className="truncate font-semibold text-[#111111]">{i.subject}</span>
            <span className="shrink-0 text-[#6B7280]">
              {i.status === "sending" ? "Sending…" : `${i.sent_at ? new Date(i.sent_at).toLocaleDateString() : ""} · ${i.sent_count || 0} sent`}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
