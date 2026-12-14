import React, { useState } from "react";
import { api } from "@/lib/api";

const PROBLEM_TEXT = {
  typo: (s) => `Typo – did you mean ${s}`,
  tld: (s) => `Typo – did you mean ${s}`,
  no_mail_server: () => "Email domain not found",
  unverified_48h: () => "Not verified after 48 hours",
  format: () => "Format problem",
};

const day = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");

// Read-only list of existing accounts with a likely bad email (Prompt 3).
export function AdminEmailCheck() {
  const [open, setOpen] = useState(false);
  const [rows, setRows] = useState(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const run = async () => {
    setBusy(true);
    setMsg(null);
    try {
      setRows(await api("/admin/users/email-check"));
    } catch (e) {
      setMsg(e?.message || "Could not load");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-4 mt-3 rounded-[12px] border border-[#E5E7EB] md:mx-8" data-testid="admin-email-check">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-[14px] font-semibold text-[#111111]"
        data-testid="admin-email-check-toggle"
      >
        Email check
        <span className="text-[12px] font-normal text-[#6B7280]">{open ? "Hide" : "Show"}</span>
      </button>
      {open ? (
        <div className="border-t border-[#F3F4F6] px-4 py-3">
          <p className="text-[12px] text-[#6B7280]">Accounts with a likely wrong email, or not verified 48 hours after sign-up. Read-only.</p>
          <button
            type="button"
            onClick={run}
            disabled={busy}
            className="mt-2 rounded-full bg-[#111111] px-4 py-1.5 text-[13px] font-semibold text-white hover:bg-[#D62828] disabled:opacity-60"
            data-testid="admin-email-check-run"
          >
            {busy ? "Checking…" : "Run check"}
          </button>
          {msg ? <p className="mt-2 text-[12px] text-[#DC2626]" data-testid="admin-email-check-error">{msg}</p> : null}
          {rows ? (
            <ul className="mt-3 divide-y divide-[#F3F4F6]" data-testid="admin-email-check-list">
              {rows.length === 0 ? <li className="py-4 text-[13px] text-[#6B7280]" data-testid="admin-email-check-empty">No problems found.</li> : null}
              {rows.map((r) => (
                <li key={r.id} className="py-2.5" data-testid={`admin-email-check-row-${r.id}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <p className="text-[14px] font-semibold text-[#111111]">
                      {r.name || "—"} <span className="font-normal capitalize text-[#6B7280]">· {r.role}</span>
                    </p>
                    <p className="text-[11px] text-[#9CA3AF]">Signed up {day(r.created_at)} · Verified {r.email_verified ? "yes" : "no"}</p>
                  </div>
                  <p className="break-all text-[13px] text-[#374151]">{r.email}</p>
                  <p className="text-[12px] font-semibold text-[#B45309]" data-testid={`admin-email-check-problem-${r.id}`}>
                    {(PROBLEM_TEXT[r.problem] || (() => r.problem))(r.suggestion)}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
