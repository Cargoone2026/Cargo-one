import React, { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

export function useBotFields() {
  const startedAt = useRef(Date.now());
  const [website, setWebsite] = useState("");
  const field = (
    <input
      type="text"
      name="company_website"
      value={website}
      onChange={(e) => setWebsite(e.target.value)}
      autoComplete="off"
      tabIndex={-1}
      aria-hidden="true"
      className="absolute -left-[9999px] h-0 w-0 opacity-0"
      data-testid="signup-honeypot"
    />
  );
  const payload = () => ({
    company_website: website,
    form_started_at: startedAt.current,
    form_elapsed_ms: Date.now() - startedAt.current,
  });
  return { field, payload };
}

function useCountdown() {
  const [left, setLeft] = useState(60);
  useEffect(() => {
    if (left <= 0) return undefined;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);
  return [left, () => setLeft(60)];
}

const DOMAIN_FIXES = {
  "gmial.com": "gmail.com", "gamil.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com",
  "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.co.uk", "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com",
  "yaho.co.uk": "yahoo.co.uk", "yahoo.co": "yahoo.co.uk", "yaho.com": "yahoo.com", "yahoo.con": "yahoo.com",
  "icloud.co": "icloud.com", "iclod.com": "icloud.com", "icloud.con": "icloud.com",
  "gnail.com": "gmail.com", "gmaill.com": "gmail.com", "gmail.cm": "gmail.com", "gmail.om": "gmail.com",
  "gmail.comm": "gmail.com", "gmail.co.uk": "gmail.com", "gmali.com": "gmail.com", "gmsil.com": "gmail.com",
  "gmil.com": "gmail.com", "gmaio.com": "gmail.com", "gmail.cpm": "gmail.com", "googlemail.co": "googlemail.com",
  "hotmai.com": "hotmail.com", "hotmail.cm": "hotmail.com", "hotmil.com": "hotmail.com", "hotmali.com": "hotmail.com",
  "hotmail.couk": "hotmail.co.uk", "hotmail.co.um": "hotmail.co.uk", "hitmail.com": "hotmail.com",
  "outllok.com": "outlook.com", "outlook.con": "outlook.com", "outlook.cm": "outlook.com", "otlook.com": "outlook.com",
  "live.co": "live.co.uk", "live.con": "live.com",
  "yahooo.com": "yahoo.com", "yahoo.cm": "yahoo.com", "yhoo.com": "yahoo.com", "yahoo.couk": "yahoo.co.uk",
  "icoud.com": "icloud.com", "icloud.cm": "icloud.com", "iclould.com": "icloud.com",
  "btinternet.co": "btinternet.com", "btinterent.com": "btinternet.com", "btinternet.con": "btinternet.com",
  "aol.co": "aol.com", "aol.con": "aol.com",
};

// TLD typos on any domain (".cm" only for well-known providers), same as backend email_check.py.
const TLD_FIXES = [[".couk", ".co.uk"], [".co.um", ".co.uk"], [".org.um", ".org.uk"], [".con", ".com"], [".cmo", ".com"], [".comm", ".com"]];
const PROVIDERS = ["gmail", "googlemail", "hotmail", "outlook", "live", "yahoo", "icloud", "me", "aol", "btinternet", "sky", "virginmedia"];

function fixTld(domain) {
  const hit = TLD_FIXES.find(([bad]) => domain.endsWith(bad));
  if (hit) return domain.slice(0, -hit[0].length) + hit[1];
  if (domain.endsWith(".cm") && PROVIDERS.includes(domain.slice(0, -3))) return `${domain.slice(0, -3)}.com`;
  return null;
}

export function suggestEmail(email) {
  const [local, domain] = (email || "").trim().split("@");
  const d = (domain || "").toLowerCase();
  const fix = local && d ? DOMAIN_FIXES[d] || fixTld(d) : null;
  return fix ? `${local}@${fix}` : null;
}

export const emailsMatch = (a, b) => (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();

export function EmailTypoHint({ email, onPick, testId = "email-typo-hint" }) {
  const s = suggestEmail(email);
  if (!s) return null;
  return (
    <p className="mt-1 text-[12px] text-[#6B7280]" data-testid={testId}>
      Did you mean{" "}
      <button type="button" onClick={() => onPick(s)} className="font-semibold text-[#D62828] underline" data-testid={`${testId}-apply`}>
        {s}
      </button>
      ?
    </p>
  );
}

function ChangeEmail({ email, onChanged }) {
  const { refresh } = useAuth();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(email);
  const [busy, setBusy] = useState(false);
  const submit = async () => {
    setBusy(true);
    const ok = await onChanged(async () => {
      const u = await api("/auth/me/change-unverified-email", { method: "POST", body: { email: value.trim() } });
      await refresh();
      return u.email;
    });
    setBusy(false);
    if (ok) setOpen(false);
  };
  if (!open) {
    return (
      <button type="button" onClick={() => { setValue(email); setOpen(true); }} data-testid="email-code-change" className="text-[#6B7280] underline">
        Wrong email? Change it
      </button>
    );
  }
  return (
    <div className="mt-2 w-full space-y-2" data-testid="email-code-change-form">
      <input
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        autoCapitalize="none"
        autoComplete="email"
        data-testid="email-code-change-input"
        className="w-full rounded-[12px] border border-[#E5E7EB] bg-white px-4 py-3 text-[16px] text-[#111111] outline-none focus:border-[#111111]"
      />
      <EmailTypoHint email={value} onPick={setValue} testId="email-code-change-hint" />
      <button
        type="button"
        disabled={busy || !value.trim()}
        onClick={submit}
        data-testid="email-code-change-submit"
        className="w-full rounded-full border border-[#111111] py-3 text-[14px] font-bold text-[#111111] disabled:opacity-60"
      >
        {busy ? "Sending…" : "Send code to this email"}
      </button>
    </div>
  );
}

export function EmailCodeStep({ email: initialEmail, onVerified, onSkip, autoSend = false, cta = "Verify & post job" }) {
  const { refresh, user } = useAuth();
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  const [info, setInfo] = useState(null);
  const [busy, setBusy] = useState(false);
  const [left, restart] = useCountdown();
  const sent = useRef(false);
  const [email, setEmail] = useState(initialEmail);

  const changeEmail = async (run) => {
    setError(null);
    try {
      setEmail(await run());
      setInfo("A new code is on its way.");
      setCode("");
      restart();
      return true;
    } catch (e) {
      setError(e?.message || "Could not change your email.");
      return false;
    }
  };

  const resend = async (auto = false) => {
    setError(null);
    try {
      await api("/auth/resend-code", { method: "POST" });
      setInfo("A new code is on its way.");
      setCode("");
      restart();
    } catch (e) {
      if (auto && e?.status === 429) setInfo("We've already sent you a code — check your inbox.");
      else setError(e?.message || "Could not send a new code.");
    }
  };

  useEffect(() => {
    if (autoSend && !sent.current) {
      sent.current = true;
      resend(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSend]);

  const verify = async (e) => {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await api("/auth/verify-email", { method: "POST", body: { code: code.trim() } });
      await refresh();
      onVerified();
    } catch (err) {
      setError(err?.message || "That code isn't right.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div data-testid="email-code-step">
      <h2 className="text-[24px] font-bold leading-tight text-[#111111]">Check your email</h2>
      <p className="mb-4 mt-2 text-[14px] text-[#374151]">
        We've sent a 6-digit code to <span className="font-semibold">{email}</span>. {user?.role === "driver" ? "Enter it to finish setting up your account." : `Enter it to ${onSkip ? "post jobs" : "post your job"}.`}
      </p>
      <form onSubmit={verify} className="space-y-3">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="123456"
          data-testid="email-code-input"
          className="w-full rounded-[12px] border border-[#E5E7EB] bg-white px-4 py-3 text-center text-[24px] font-bold tracking-[8px] text-[#111111] outline-none focus:border-[#111111]"
        />
        {info && !error ? <p className="text-[13px] text-[#16A34A]" data-testid="email-code-info">{info}</p> : null}
        {error ? <p className="text-[13px] text-[#DC2626]" data-testid="email-code-error">{error}</p> : null}
        <button
          type="submit"
          disabled={busy || code.length !== 6}
          data-testid="email-code-verify"
          className="w-full rounded-full bg-[#D62828] py-4 text-[16px] font-bold text-white transition-opacity disabled:opacity-60"
        >
          {busy ? "Checking…" : cta}
        </button>
        <p className="text-[12px] text-[#6B7280]" data-testid="email-code-spam-note">No code? Check your spam or junk folder.</p>
      </form>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13px]">
        <button type="button" disabled={left > 0} onClick={() => resend()} data-testid="email-code-resend" className="font-semibold text-[#D62828] disabled:text-[#9CA3AF]">
          {left > 0 ? `Resend code in ${left}s` : "Resend code"}
        </button>
        <ChangeEmail email={email} onChanged={changeEmail} />
        {onSkip ? (
          <button type="button" onClick={onSkip} data-testid="email-code-skip" className="text-[#6B7280] underline">
            I'll do this later
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function VerifyEmailBanner() {
  const { user } = useAuth();
  const [state, setState] = useState(null);
  const [open, setOpen] = useState(false);
  if (!user || user.email_verified !== false) return null;
  if (open) {
    return (
      <div className="mx-4 mt-4 max-w-[480px] rounded-[12px] border border-[#E5E7EB] p-4 md:mx-8" data-testid="verify-email-banner-code">
        <EmailCodeStep email={user.email} onVerified={() => setOpen(false)} onSkip={() => setOpen(false)} cta="Verify email" />
      </div>
    );
  }
  const resend = async () => {
    try {
      await api("/auth/resend-code", { method: "POST" });
      setState("A new code and link are on their way — check your email.");
    } catch (e) {
      setState(e?.message || "Could not send a new code.");
    }
  };
  return (
    <div className="mx-4 mt-4 flex flex-wrap items-center gap-2 rounded-[12px] border border-[#F59E0B] bg-[#FFFBEB] px-4 py-3 text-[13px] text-[#78350F] md:mx-8" data-testid="verify-email-banner">
      <span>{user.role === "driver" ? "Please verify your email address." : "Verify your email to post jobs."}</span>
      <button type="button" onClick={() => setOpen(true)} data-testid="verify-email-banner-enter" className="font-bold underline">
        Enter code
      </button>
      <button type="button" onClick={resend} data-testid="verify-email-banner-resend" className="font-bold underline">
        Resend code
      </button>
      {state ? <span data-testid="verify-email-banner-state">{state}</span> : null}
    </div>
  );
}
