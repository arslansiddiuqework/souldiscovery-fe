import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { LegalCard, LegalSection } from "@/components/marketing/legal-content";
import { BRAND_NAME } from "@/lib/branding";
import { CookieSettingsButton } from "@/components/analytics/consent-banner";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "Which cookies Soul Discovery uses, what analytics we collect with your consent, and how to change your choice.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Cookie Policy" path="/cookies" />
      <InfoPageShell
        badge="Cookie Policy"
        title={
          <>
            How {BRAND_NAME} uses{" "}
            <span className="text-gradient-brand">cookies</span>
          </>
        }
        description="A short overview of cookies and similar technologies used to keep the app working."
      >
        <LegalCard>
          <p className="text-sm text-[#806A79]">
            Last updated: December 9, 2026
          </p>

          <LegalSection title="What cookies are">
            <p>
              Cookies are small text files stored on your device. {BRAND_NAME}{" "}
              also uses related browser storage (local storage) for some
              preferences.
            </p>
          </LegalSection>

          <LegalSection title="Essential cookies and storage">
            <p>
              These keep the app working and are always on. They include the
              secure, httpOnly session cookie that keeps you signed in (
              <code>sd_session</code>), a non-secret signed-in hint (
              <code>sd_signed_in</code>), and local storage that remembers
              settings such as your theme and your cookie choice (
              <code>sd_analytics_consent</code>).
            </p>
          </LegalSection>

          <LegalSection title="Analytics cookies (only with your consent)">
            <p>
              If you choose Accept, we use Google Analytics 4 to understand
              which public pages people visit and how many people sign up or
              start an assessment. Google Analytics sets the <code>_ga</code>{" "}
              and <code>_ga_*</code> cookies, which last up to 2 years.
            </p>
            <p>
              We do not load Google Analytics until you accept. Page views are
              recorded only for public pages, never for signed-in screens such
              as your dashboard, conversations, mood entries or assessment
              results. We never send which assessment you took or any answers,
              and advertising features, ad personalization and Google signals
              are switched off.
            </p>
          </LegalSection>

          <LegalSection title="Your controls">
            <p>
              You can change your choice at any time. If you withdraw consent,
              Google Analytics stops and its cookies are deleted from this site.
            </p>
            <p>
              <CookieSettingsButton className="font-semibold text-[#B74783] hover:underline" />
            </p>
            <p>
              Most browsers also let you block or delete cookies. If you block
              essential cookies, some features (including sign-in) may not work
              correctly. We do not use cookies to sell your personal
              information.
            </p>
          </LegalSection>

          <LegalSection title="Learn more">
            <p>
              For broader data practices, see our{" "}
              <Link
                href="/privacy"
                className="font-semibold text-[#B74783] hover:underline"
              >
                Privacy Policy
              </Link>
              . Questions are welcome via{" "}
              <Link
                href="/contact"
                className="font-semibold text-[#B74783] hover:underline"
              >
                Contact Us
              </Link>
              .
            </p>
          </LegalSection>
        </LegalCard>
      </InfoPageShell>
    </>
  );
}
