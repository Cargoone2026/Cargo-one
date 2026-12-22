// Google Analytics 4, loaded only after explicit consent (UK PECR / GDPR). Anonymous page views only.
const GA_ID = "G-G5NKZYESDR";
export const CONSENT_KEY = "cargoone.cookie_consent.v3";
export const CONSENT_EVENT = "cargoone:consent-changed";
export const OPEN_SETTINGS_EVENT = "cargoone:open-cookie-settings";
export const AD_CONSENT_KEY = "cargoone.ad_measurement.v1";

const BLOCKED_SEGMENTS = new Set(["admin", "customer", "driver", "driver-profile", "auth", "settings"]);

export function isTrackablePath(pathname) {
  return !BLOCKED_SEGMENTS.has(pathname.split("/").filter(Boolean)[0] || "");
}

export function getConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

export function setConsent(value) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage disabled — choice applies to this page view only */
  }
  if (value !== "analytics") revokeAnalytics();
  if (value !== "analytics") setAdConsent(false);
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

// Optional ad measurement (Google Ads conversions). Never on without analytics; ad_personalization always denied.
export function getAdConsent() {
  try {
    return localStorage.getItem(AD_CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function setAdConsent(granted) {
  try {
    if (granted) localStorage.setItem(AD_CONSENT_KEY, "granted");
    else localStorage.removeItem(AD_CONSENT_KEY);
  } catch {
    /* storage disabled — choice applies to this page view only */
  }
  if (loaded) {
    gtag("consent", "update", { ad_storage: granted ? "granted" : "denied", ad_user_data: granted ? "granted" : "denied", ad_personalization: "denied" });
  }
  if (!granted) clearAdCookies();
}

function gtag() {
  window.dataLayer.push(arguments); // eslint-disable-line prefer-rest-params
}

let loaded = false;

function loadAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (loaded) {
    gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = gtag;
  gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  gtag("consent", "update", { analytics_storage: "granted" });
  if (getAdConsent()) gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied" });
  gtag("js", new Date());
  gtag("config", GA_ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  s.setAttribute("data-testid", "ga-script");
  document.head.appendChild(s);
}

function clearGaCookies() {
  const host = window.location.hostname.split(".");
  const domains = host.map((_, i) => host.slice(i).join(".")).filter((d) => d.includes("."));
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n === "_ga" || n.startsWith("_ga_")).forEach((name) => {
    const expire = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expire;
    domains.forEach((d) => { document.cookie = `${expire}; domain=.${d}`; });
  });
}

function clearAdCookies() {
  const host = window.location.hostname.split(".");
  const domains = host.map((_, i) => host.slice(i).join(".")).filter((d) => d.includes("."));
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n.startsWith("_gcl_")).forEach((name) => {
    const expire = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    document.cookie = expire;
    domains.forEach((d) => { document.cookie = `${expire}; domain=.${d}`; });
  });
}

function revokeAnalytics() {
  window[`ga-disable-${GA_ID}`] = true;
  if (loaded) gtag("consent", "update", { analytics_storage: "denied" });
  clearGaCookies();
}

// Anonymous conversion events (sign_up / job_posted) — fixed paths, whitelisted params, consent only.
const CONVERSIONS = {
  sign_up: { path: "/auth/register", params: { method: ["email"], role: ["customer", "driver"] } },
  job_posted: { path: "/customer/post-job", params: { booking_type: ["bid", "fixed", "asap", "asap_recovery"] } },
};

export function trackConversion(name, params = {}) {
  try {
    const def = CONVERSIONS[name];
    if (!def || getConsent() !== "analytics") return;
    const key = `ga-disable-${GA_ID}`;
    const ready = !!(window.google_tag_manager && window.google_tag_manager[GA_ID]);
    const signedIn = !isTrackablePath(window.location.pathname);
    loadAnalytics();
    window[key] = false;
    // Cold load on a signed-in page: keep GA disabled while it initialises (its automatic page_view would carry the
    // real URL) and enable it only for our event, via functions queued in GA's own command queue.
    if (signedIn && !ready) {
      window[key] = true;
      window.dataLayer.push(function beforeConversion() { window[key] = false; });
    }
    const allowed = {};
    Object.entries(def.params).forEach(([k, values]) => {
      if (values.includes(params[k])) allowed[k] = params[k];
    });
    gtag("event", name, { ...allowed, page_location: `${window.location.origin}${def.path}`, page_path: def.path, transport_type: "beacon" });
    if (signedIn) {
      // Re-disable straight after the event, before the app's redirect can trigger GA's history-change page_view.
      const disable = () => {
        if (!isTrackablePath(window.location.pathname)) window[key] = true;
      };
      window.dataLayer.push(function afterConversion() { disable(); });
      if (ready) disable();
      setTimeout(disable, 1500);
    }
  } catch {
    /* analytics must never break the app */
  }
}

// Called on every SPA route change; sends a page view with the bare path (no query string or hash).
export function trackPage(pathname) {
  if (getConsent() !== "analytics") return;
  if (!isTrackablePath(pathname)) {
    if (loaded) window[`ga-disable-${GA_ID}`] = true;
    return;
  }
  loadAnalytics();
  const page_location = `${window.location.origin}${pathname}`;
  gtag("set", { page_location, page_path: pathname });
  gtag("event", "page_view", { page_location, page_path: pathname, page_title: document.title });
}
