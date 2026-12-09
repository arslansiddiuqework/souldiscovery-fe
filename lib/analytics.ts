/**
 * Google Analytics 4 with Consent Mode v2.
 *
 * - Nothing loads from Google until the visitor accepts analytics cookies.
 * - Ad storage, ad personalization and Google signals stay off.
 * - Page views are sent only for public pages; signed-in app screens
 *   (therapy, dashboard, results…) are never reported.
 * - Events never carry health details such as which assessment was taken.
 */
import { PRIVATE_ROUTE_PREFIXES } from "@/lib/site";

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

export type ConsentChoice = "granted" | "denied";

const CONSENT_KEY = "sd_analytics_consent";
/** Bump to ask everyone again after a material change to what we collect. */
const CONSENT_VERSION = 1;
export const CONSENT_OPEN_EVENT = "sd:open-consent";
export const CONSENT_CHANGE_EVENT = "sd:consent-change";

type StoredConsent = { v: number; choice: ConsentChoice; at: string };

export function readConsent(): ConsentChoice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (parsed?.v !== CONSENT_VERSION) return null;
    return parsed.choice === "granted" || parsed.choice === "denied" ? parsed.choice : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    const value: StoredConsent = { v: CONSENT_VERSION, choice, at: new Date().toISOString() };
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(value));
  } catch {
    // Storage blocked: the choice still applies for this page view.
  }
  window.dispatchEvent(new CustomEvent<ConsentChoice>(CONSENT_CHANGE_EVENT, { detail: choice }));
}

/** Reopen the consent banner (footer "Cookie settings", cookie policy page). */
export function openConsentSettings() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

export function isTrackablePath(pathname: string) {
  return !PRIVATE_ROUTE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

type Gtag = (...args: unknown[]) => void;

function gtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const fn = (window as unknown as { gtag?: Gtag }).gtag;
  return typeof fn === "function" ? fn : null;
}

/**
 * Path as reported to analytics. Assessment pages are reported without their
 * slug so GA never learns which assessment someone viewed or took.
 */
export function analyticsPath(pathname: string) {
  if (/^\/assessments\/[^/]+\/take\/?$/.test(pathname)) return "/assessments/take";
  // Assessment landing pages: report without the slug too (privacy policy:
  // GA never receives assessment names). Search Console covers per-page SEO.
  if (/^\/assessments\/[^/]+\/?$/.test(pathname)) return "/assessments/page";
  return pathname;
}

/** Events fired before gtag is ready (e.g. on a full page load) wait here. */
const pending: [string, Record<string, string>][] = [];
let ready = false;

/** Called once gtag.js has loaded; sends any queued events. */
export function markAnalyticsReady() {
  ready = true;
  const fn = gtag();
  while (fn && pending.length) {
    const [name, params] = pending.shift()!;
    fn("event", name, params);
  }
}

/**
 * Send a conversion or product event, only with consent. Keep params free of
 * personal or health information.
 */
export function trackEvent(name: "sign_up" | "assessment_start", params?: Record<string, string>) {
  if (!GA_MEASUREMENT_ID || readConsent() !== "granted") return;
  const fn = gtag();
  if (ready && fn) fn("event", name, params ?? {});
  else pending.push([name, params ?? {}]);
}

export function trackPageView(pathname: string) {
  if (!GA_MEASUREMENT_ID || !isTrackablePath(pathname)) return;
  const fn = gtag();
  if (!fn) return;
  const path = analyticsPath(pathname);
  // Set globally (not just on the event): GA otherwise reports the real
  // document URL, including the assessment slug and query string.
  fn("set", {
    page_location: `${window.location.origin}${path}`,
    page_path: path,
    page_title: document.title,
  });
  fn("event", "page_view");
}
