import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getConsent } from "@/lib/analytics";

const WA_URL = `https://wa.me/447983299049?text=${encodeURIComponent("Hi CargoOne, I need help with a transport job.")}`;
const LABEL = "Message CargoOne on WhatsApp";
const HIDDEN = /^\/(get-quote|auth|login|register|signup|checkout|payment|post-job|customer|driver|admin|account)(\/|$)/;

const track = () => {
  try {
    if (getConsent() === "analytics" && typeof window.gtag === "function") window.gtag("event", "whatsapp_float_click");
  } catch {
    // analytics must never break the link
  }
};

const CSS = `
@keyframes co-wa-pulse { 0% { transform: scale(1); opacity: .55 } 37.5% { transform: scale(1.6); opacity: 0 } 100% { transform: scale(1.6); opacity: 0 } }
.co-wa-ring { animation: co-wa-pulse 4s ease-out infinite; }
.co-wa-btn { bottom: calc(16px + env(safe-area-inset-bottom)); transition: transform .2s ease; }
.co-wa-btn:hover, .co-wa-btn:active { transform: scale(1.08); }
@media (max-width: 767px) { .co-wa-btn.co-wa-has-bar { display: none; } }
@media (prefers-reduced-motion: reduce) { .co-wa-ring { animation: none; opacity: 0; } .co-wa-btn { transition: none; } }
`;

export function FloatingWhatsApp() {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(() => !!getConsent());
  const [hasBar, setHasBar] = useState(false);

  useEffect(() => {
    const check = () => {
      if (getConsent()) setReady(true);
      setHasBar(!!document.querySelector('[data-testid="recovery-whatsapp-bar"]'));
    };
    check();
    const t = setInterval(check, 1000);
    return () => clearInterval(t);
  }, [pathname]);

  if (!ready || HIDDEN.test(pathname)) return null;
  return (
    <>
      <style>{CSS}</style>
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={track}
        aria-label={LABEL}
        title={LABEL}
        data-testid="floating-whatsapp"
        className={`co-wa-btn fixed right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_6px_20px_rgba(0,0,0,0.25)] md:h-[60px] md:w-[60px] ${hasBar ? "co-wa-has-bar" : ""}`}
      >
        <span className="co-wa-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]" aria-hidden="true" />
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true" className="relative">
          <path d="M16.04 3C9 3 3.3 8.7 3.3 15.73c0 2.25.6 4.45 1.72 6.38L3.2 28.8l6.86-1.8a12.7 12.7 0 0 0 5.98 1.52h.01c7.03 0 12.74-5.7 12.74-12.73 0-3.4-1.33-6.6-3.73-9A12.66 12.66 0 0 0 16.04 3Zm0 23.37h-.01c-1.9 0-3.77-.51-5.4-1.48l-.39-.23-4.07 1.07 1.09-3.97-.25-.41a10.55 10.55 0 0 1-1.62-5.62c0-5.84 4.75-10.6 10.6-10.6 2.83 0 5.49 1.1 7.49 3.11a10.52 10.52 0 0 1 3.1 7.5c0 5.84-4.75 10.6-10.54 10.6Zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.5-2.56-1.58-.95-.85-1.59-1.89-1.77-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.35-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </a>
    </>
  );
}
