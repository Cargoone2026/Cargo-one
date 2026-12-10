import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Smartphone, X } from "lucide-react";
import { getConsent } from "@/lib/analytics";
import { AppStoreButtons, APP_STORE, PLAY_STORE } from "@/components/marketing/AppStoreButtons";

const LABEL = "Get the CargoOne app";
// Same rule as FloatingWhatsApp.
const HIDDEN = /^\/(get-quote|auth|login|register|signup|checkout|payment|post-job|customer|driver|admin|account)(\/|$)/;
const DRIVER_PAGES = /^\/(drivers|find-jobs)(\/|$)/;

const track = () => {
  try {
    if (getConsent() === "analytics" && typeof window.gtag === "function") window.gtag("event", "get_app_float_click");
  } catch {
    // analytics must never break the button
  }
};

const platform = () => {
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  if (/Android/i.test(ua)) return "android";
  return "other";
};

const CSS = `
.co-app-btn { bottom: calc(84px + env(safe-area-inset-bottom)); transition: transform .2s ease; }
.co-app-btn:hover, .co-app-btn:active { transform: scale(1.08); }
.co-app-card { bottom: calc(152px + env(safe-area-inset-bottom)); }
@media (min-width: 768px) { .co-app-btn { bottom: calc(88px + env(safe-area-inset-bottom)); } .co-app-card { bottom: calc(160px + env(safe-area-inset-bottom)); } }
@media (max-width: 767px) { .co-app-btn.co-app-has-bar { display: none; } }
@media (prefers-reduced-motion: reduce) { .co-app-btn { transition: none; } }
`;

function AppCard({ app, onClose }) {
  return (
    <div role="dialog" aria-label={LABEL} data-testid="get-app-card" className="co-app-card fixed right-4 z-40 w-[min(320px,calc(100vw-32px))] rounded-2xl bg-white p-5 shadow-[0_12px_40px_rgba(0,0,0,0.25)] ring-1 ring-black/5">
      <button type="button" onClick={onClose} aria-label="Close" data-testid="get-app-card-close" className="absolute right-3 top-3 rounded-full p-1 text-[#4B5563] hover:bg-[#F3F4F6]">
        <X className="h-4 w-4" />
      </button>
      <h2 className="pr-6 text-[17px] font-bold text-[#0E0F13]">{LABEL}</h2>
      <p className="mt-1 text-[14px] text-[#4B5563]">Post your job free or find jobs near you. Book 24/7.</p>
      <div className="mt-3"><AppStoreButtons app={app} /></div>
    </div>
  );
}

export function FloatingGetApp() {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(() => !!getConsent());
  const [hasBar, setHasBar] = useState(false);
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  const app = DRIVER_PAGES.test(pathname) ? "driver" : "customer";

  useEffect(() => {
    const check = () => {
      if (getConsent()) setReady(true);
      setHasBar(!!document.querySelector('[data-testid="recovery-whatsapp-bar"]'));
    };
    check();
    setOpen(false);
    const t = setInterval(check, 1000);
    return () => clearInterval(t);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => wrap.current && !wrap.current.contains(e.target) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  if (!ready || HIDDEN.test(pathname)) return null;

  const onClick = () => {
    track();
    const p = platform();
    if (p === "ios") window.open(APP_STORE[app], "_blank", "noopener");
    else if (p === "android") window.open(PLAY_STORE[app], "_blank", "noopener");
    else setOpen((o) => !o);
  };

  return (
    <div ref={wrap}>
      <style>{CSS}</style>
      {open ? <AppCard app={app} onClose={() => setOpen(false)} /> : null}
      <button
        type="button"
        onClick={onClick}
        aria-label={LABEL}
        title={LABEL}
        aria-expanded={open}
        data-testid="floating-get-app"
        data-app={app}
        className={`co-app-btn fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#0E0F13] text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] md:h-[60px] md:w-[60px] ${hasBar ? "co-app-has-bar" : ""}`}
      >
        <Smartphone className="h-7 w-7" aria-hidden="true" />
      </button>
    </div>
  );
}
