import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

const STORAGE_KEY = "pillango:analytics-consent";
const OPEN_SETTINGS_EVENT = "pillango:open-analytics-settings";
export const analyticsMeasurementId = import.meta.env["VITE_GA4_MEASUREMENT_ID"]?.trim() || "G-90YLZDZ7YC";
type Consent = "granted" | "denied" | null;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readConsent(): Consent {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function AnalyticsSettingsButton() {
  if (!/^G-[A-Z0-9]+$/i.test(analyticsMeasurementId)) return null;
  return <button type="button" className="analytics-preferences" onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}>Analitikai hozzájárulás módosítása</button>;
}

function clearAnalyticsCookies() {
  const domains = [undefined, location.hostname, `.${location.hostname}`, `.${location.hostname.replace(/^www\./, "")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!name || !/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain ? `; Domain=${domain}` : ""}`;
    }
  }
}

function consentState(granted: boolean) {
  const state = granted ? "granted" : "denied";
  return {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  };
}

export function AnalyticsConsent({ measurementId, pathname }: { measurementId: string; pathname: string }) {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const enabled = /^G-[A-Z0-9]+$/i.test(measurementId);
  const publicPage = ["/", "/about", "/adatkezeles", "/elo-pillango-szolgaltatas"].includes(pathname);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  useEffect(() => {
    function openSettings() { setEditing(true); }
    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY && event.key !== null) return;
      const next = event.key === null ? null : event.newValue;
      if (next !== "granted") clearAnalyticsCookies();
      setConsent(next === "granted" || next === "denied" ? next : null);
      setEditing(false);
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!enabled || !ready || !publicPage) return;
    const analyticsWindow = window as AnalyticsWindow;
    analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
    analyticsWindow.gtag = analyticsWindow.gtag || function () {
      analyticsWindow.dataLayer?.push(arguments);
    };

    analyticsWindow.gtag("consent", "default", {
      ...consentState(false),
      wait_for_update: 500,
    });
    analyticsWindow.gtag("set", "ads_data_redaction", true);

    if (!document.getElementById("pillango-ga4")) {
      const script = document.createElement("script");
      script.id = "pillango-ga4";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
      document.head.appendChild(script);
    }

    analyticsWindow.gtag("js", new Date());
    analyticsWindow.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: `${location.origin}${pathname}`,
      page_referrer: "",
    });
    analyticsWindow.gtag("event", "page_view", {
      page_location: `${location.origin}${pathname}`,
      page_referrer: "",
    });

    const onConversion = (event: Event) => {
      const detail = (event as CustomEvent<{ event?: string }>).detail;
      if (detail?.event === "quote_submitted" && readConsent() === "granted") {
        analyticsWindow.gtag?.("event", "generate_lead", {
          page_location: `${location.origin}${pathname}`,
          page_referrer: "",
        });
      }
    };
    window.addEventListener("pillango:conversion", onConversion);
    return () => window.removeEventListener("pillango:conversion", onConversion);
  }, [enabled, measurementId, pathname, publicPage, ready]);

  useEffect(() => {
    if (!enabled || !ready || !publicPage || consent === null) return;
    const analyticsWindow = window as AnalyticsWindow;
    analyticsWindow.gtag = analyticsWindow.gtag || function () {
      analyticsWindow.dataLayer?.push(arguments);
    };
    analyticsWindow.gtag("consent", "update", consentState(consent === "granted"));
  }, [consent, enabled, publicPage, ready]);

  function choose(value: Exclude<Consent, null>) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch { /* Choice remains in memory. */ }
    if (value === "denied") clearAnalyticsCookies();
    setConsent(value);
    setEditing(false);
  }

  if (!enabled || !ready || !publicPage) return null;
  if (consent && !editing) return null;
  return (
    <aside className="analytics-banner" aria-label="Analitikai sütik beállítása">
      <div>
        <strong>Segítesz jobbá tenni az oldalt?</strong>
        <p>Hozzájárulásoddal Google Analytics segítségével mérjük az oldallátogatásokat és a sikeres ajánlatkérések számát. Consent Mode működik: elutasításkor nem állítunk Analytics-sütiket, és a Google csak korlátozott, cookieless mérési jelzéseket kaphat. A döntésed később módosítható. <Link to="/adatkezeles">Adatkezelési tájékoztató</Link></p>
      </div>
      <div className="analytics-actions">
        <button type="button" onClick={() => choose("denied")}>Elutasítom</button>
        <button type="button" onClick={() => choose("granted")}>Elfogadom</button>
      </div>
    </aside>
  );
}