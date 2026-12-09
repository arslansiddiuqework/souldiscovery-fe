"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const GTAG_READY_EVENT = "sd:gtag-ready";
import {
  CONSENT_CHANGE_EVENT,
  GA_MEASUREMENT_ID,
  type ConsentChoice,
  analyticsPath,
  isTrackablePath,
  markAnalyticsReady,
  readConsent,
  trackPageView,
} from "@/lib/analytics";

/** Remove GA cookies after consent is withdrawn. */
function clearGaCookies() {
  const host = window.location.hostname;
  const domains = [host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  document.cookie
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))
    .forEach((name) => {
      for (const domain of domains) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
      }
      document.cookie = `${name}=; Max-Age=0; path=/`;
    });
}

/**
 * Loads gtag.js only after the visitor accepts analytics, then reports page
 * views on client-side navigation (public pages only).
 */
export function GoogleAnalytics() {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const lastPath = useRef<string | null>(null);
  // Google's tag sends one automatic page view with the full address when it
  // starts, whatever our config says. So only start it on a page whose
  // address is safe to share: never on a private route or an assessment.
  const [canStart, setCanStart] = useState(false);

  useEffect(() => {
    const safeQuery = [...new URLSearchParams(window.location.search).keys()].every((k) =>
      k.startsWith("utm_"),
    );
    if (!canStart && pathname && safeQuery && isTrackablePath(pathname) && analyticsPath(pathname) === pathname) {
      setCanStart(true);
    }
  }, [canStart, pathname]);

  useEffect(() => {
    setConsent(readConsent());
    const onChange = (e: Event) => {
      const choice = (e as CustomEvent<ConsentChoice>).detail;
      setConsent(choice);
      const w = window as unknown as Record<string, unknown> & { gtag?: (...a: unknown[]) => void };
      if (choice === "denied") {
        w[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
        w.gtag?.("consent", "update", { analytics_storage: "denied" });
        clearGaCookies();
      } else {
        w[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
        w.gtag?.("consent", "update", { analytics_storage: "granted" });
      }
    };
    window.addEventListener(CONSENT_CHANGE_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onChange);
  }, []);

  useEffect(() => {
    const w = window as unknown as { __sdGtagLoaded?: boolean };
    if (w.__sdGtagLoaded) setReady(true);
    const onReady = () => setReady(true);
    window.addEventListener(GTAG_READY_EVENT, onReady);
    return () => window.removeEventListener(GTAG_READY_EVENT, onReady);
  }, []);

  useEffect(() => {
    if (!ready || consent !== "granted" || !pathname) return;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackPageView(pathname);
    // Page view first, then any events queued before gtag loaded.
    markAnalyticsReady();
  }, [ready, consent, pathname]);

  if (!GA_MEASUREMENT_ID || consent !== "granted" || !canStart) return null;

  return (
    <>
      <Script id="ga-consent-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
});
function sdClean(url) {
  try {
    var u = new URL(url);
    var p = u.pathname.replace(/^\\/assessments\\/[^/]+\\/take\\/?$/, '/assessments/take');
    p = p.replace(/^\\/assessments\\/(?!take$|page$)[^/]+\\/?$/, '/assessments/page');
    return u.origin + p;
  } catch (e) { return ''; }
}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}', {
  send_page_view: false,
  allow_google_signals: false,
  allow_ad_personalization_signals: false,
  page_location: sdClean(location.href),
  page_referrer: document.referrer ? sdClean(document.referrer) : ''
});
// Load gtag.js only now, after config is queued. If it loads first it
// configures itself with defaults (automatic page view with the full URL)
// and then ignores this config as a duplicate.
if (!window.__sdGtagRequested) {
  window.__sdGtagRequested = true;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
  s.onload = function () {
    window.__sdGtagLoaded = true;
    window.dispatchEvent(new Event('${GTAG_READY_EVENT}'));
  };
  document.head.appendChild(s);
}
        `}
      </Script>
    </>
  );
}
