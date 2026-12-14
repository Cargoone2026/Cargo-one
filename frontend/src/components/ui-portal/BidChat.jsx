import React, { useCallback, useEffect, useRef, useState } from "react";
import { X as XIcon, Send, ShieldAlert } from "lucide-react";
import { api } from "@/lib/api";

const POLL_MS = 6000;
const MAX = 1000;

const time = (iso) =>
  iso ? new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "";

function Bubble({ it }) {
  const bid = it.kind === "bid";
  return (
    <li className={`flex ${it.mine ? "justify-end" : "justify-start"}`} data-testid={`bid-chat-item-${it.id}`}>
      <div className={`max-w-[85%] rounded-[14px] px-3 py-2 ${it.mine ? "bg-[#111111] text-white" : "bg-[#F4F4F4] text-[#111111]"}`}>
        {bid ? <p className={`text-[11px] font-bold uppercase tracking-[0.5px] ${it.mine ? "text-white/70" : "text-[#D62828]"}`}>{it.label}</p> : null}
        {it.text ? <p className="whitespace-pre-wrap break-words text-[14px] leading-relaxed">{it.text}</p> : null}
        <p className={`mt-0.5 text-[10px] ${it.mine ? "text-white/60" : "text-[#9CA3AF]"}`}>{time(it.created_at)}</p>
      </div>
    </li>
  );
}

function Composer({ onSend, disabled }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);
  const submit = async () => {
    if (!text.trim() || busy) return;
    setBusy(true);
    setErr(null);
    try {
      await onSend(text.trim());
      setText("");
    } catch (e) {
      setErr(e?.message || "Message not sent");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="border-t border-[#F3F4F6] p-3">
      <div className="flex items-end gap-2">
        <textarea
          rows={2}
          value={text}
          maxLength={MAX}
          disabled={disabled}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message"
          data-testid="bid-chat-input"
          className="min-h-[44px] flex-1 resize-none rounded-[12px] border border-[#E5E7EB] px-3 py-2 text-[14px] outline-none focus:border-[#111111] disabled:bg-[#F9FAFB]"
        />
        <button
          type="button"
          onClick={submit}
          disabled={disabled || busy || !text.trim()}
          data-testid="bid-chat-send"
          aria-label="Send"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D62828] text-white hover:bg-[#B91C1C] disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-1 flex items-start justify-between gap-2">
        {err ? <p className="text-[12px] font-semibold text-[#DC2626]" data-testid="bid-chat-error">{err}</p> : <span />}
        <span className="shrink-0 text-[11px] text-[#9CA3AF]">{text.length}/{MAX}</span>
      </div>
    </div>
  );
}

/** 2b — private customer↔driver chat on a bid. Pass threadId, or jobId (+ driverId for customers) to start/get. */
export function BidChat({ threadId: initialId, jobId, driverId, title, onClose }) {
  const [threadId, setThreadId] = useState(initialId || null);
  const [data, setData] = useState(null);
  const [loadErr, setLoadErr] = useState(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (threadId || !jobId) return;
    api(`/jobs/${jobId}/bid-chats`, { method: "POST", body: driverId ? { driver_id: driverId } : {} })
      .then((t) => setThreadId(t.id))
      .catch((e) => setLoadErr(e?.message || "Chat unavailable"));
  }, [threadId, jobId, driverId]);

  const load = useCallback(async () => {
    if (!threadId) return;
    try {
      setData(await api(`/bid-chats/${threadId}/messages`));
    } catch (e) {
      setLoadErr(e?.message || "Chat unavailable");
    }
  }, [threadId]);

  useEffect(() => {
    load();
    const t = setInterval(load, POLL_MS);
    return () => clearInterval(t);
  }, [load]);

  const count = data?.items?.length || 0;
  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: "end" });
  }, [count]);

  const send = async (text) => {
    await api(`/bid-chats/${threadId}/messages`, { method: "POST", body: { text } });
    await load();
  };

  const closed = data?.state === "closed";
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onClick={onClose} data-testid="bid-chat-modal">
      <div
        className="flex h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[18px] bg-white shadow-xl sm:h-[80vh] sm:rounded-[18px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#F3F4F6] px-4 py-3">
          <p className="truncate text-[16px] font-semibold text-[#111111]" data-testid="bid-chat-title">{title || "Messages"}</p>
          <button type="button" onClick={onClose} aria-label="Close" data-testid="bid-chat-close" className="rounded-full p-1.5 hover:bg-[#F4F4F4]">
            <XIcon className="h-5 w-5 text-[#6B7280]" />
          </button>
        </div>
        {data ? (
          <div
            className={`flex items-start gap-2 px-4 py-3 text-[12px] leading-relaxed ${closed ? "bg-[#F4F4F4] text-[#374151]" : "bg-[#FFFBEB] text-[#78350F]"}`}
            data-testid="bid-chat-warning"
          >
            {closed ? null : <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />}
            <p>{data.warning}</p>
          </div>
        ) : null}
        <ul className="flex-1 space-y-2 overflow-y-auto px-4 py-3" data-testid="bid-chat-items">
          {loadErr ? <li className="text-[13px] text-[#DC2626]" data-testid="bid-chat-load-error">{loadErr}</li> : null}
          {!data && !loadErr ? <li className="text-[13px] text-[#6B7280]">Loading…</li> : null}
          {(data?.items || []).map((it) => <Bubble key={`${it.kind}-${it.id}`} it={it} />)}
          <li ref={endRef} />
        </ul>
        {data && data.paused ? (
          <p className="border-t border-[#F3F4F6] px-4 py-3 text-[13px] font-semibold text-[#991B1B]" data-testid="bid-chat-paused">{data.paused_message}</p>
        ) : null}
        {data && !closed && !data.paused && !data.read_only ? <Composer onSend={send} /> : null}
      </div>
    </div>
  );
}

/** Button with an unread badge. */
export function BidChatButton({ label, unread, onClick, testID }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testID}
      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] px-3 py-1.5 text-[13px] font-semibold text-[#111111] hover:border-[#111111]"
    >
      {label}
      {unread > 0 ? (
        <span className="rounded-full bg-[#D62828] px-1.5 text-[11px] font-bold text-white" data-testid={`${testID}-unread`}>{unread}</span>
      ) : null}
    </button>
  );
}
