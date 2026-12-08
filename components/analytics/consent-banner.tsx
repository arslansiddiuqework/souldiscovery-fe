"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CONSENT_OPEN_EVENT,
  GA_MEASUREMENT_ID,
  openConsentSettings,
  readConsent,
  saveConsent,
} from "@/lib/analytics";

/**
 * Cookie consent for analytics. Accept and Reject are equally prominent, no
 * analytics runs until Accept, and the choice can be changed any time from
 * "Cookie settings" in the footer or on the Cookie Policy page.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    if (readConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  const choose = (choice: "granted" | "denied") => {
    saveConsent(choice);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-labelledby="consent-title"
      aria-describedby="consent-body"
      className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-w-[720px] rounded-2xl border border-[#EADCE5] bg-white/95 p-4 shadow-[0_12px_40px_rgba(64,27,54,0.18)] backdrop-blur md:inset-x-6 md:bottom-6 md:p-5"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
        <div className="min-w-0 flex-1">
          <h2 id="consent-title" className="text-sm font-semibold text-[#401B36]">
            Can we use analytics cookies?
          </h2>
          <p id="consent-body" className="mt-1 text-[13px] leading-relaxed text-[#6B5266]">
            They help us see which public pages people visit so we can improve them.
            We never send your conversations, mood entries or assessment answers, and
            nothing is used for ads.{" "}
            <Link href="/cookies" className="font-semibold text-[#B74783] underline-offset-2 hover:underline">
              Cookie Policy
            </Link>
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose("denied")}
            className="flex-1 rounded-full border border-[#B74783] px-5 py-2 text-sm font-semibold text-[#B74783] transition hover:bg-[#FFF1F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B74783] md:flex-none"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose("granted")}
            className="flex-1 rounded-full border border-[#B74783] bg-[#B74783] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#9E3A70] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B74783] md:flex-none"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

/** Text button that reopens the consent banner. */
export function CookieSettingsButton({ className }: { className?: string }) {
  if (!GA_MEASUREMENT_ID) return null;
  return (
    <button
      type="button"
      onClick={openConsentSettings}
      className={className}
    >
      Cookie settings
    </button>
  );
}
