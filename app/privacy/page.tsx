import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import { pageMetadata } from "@/lib/site";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { LegalCard, LegalSection } from "@/components/marketing/legal-content";
import { BRAND_NAME } from "@/lib/branding";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Soul Discovery collects, uses and protects your account information, wellness data and conversations.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Privacy Policy" path="/privacy" />
      <InfoPageShell
        badge="Privacy Policy"
        title={
          <>
            Your privacy matters to{" "}
            <span className="text-gradient-brand">{BRAND_NAME}</span>
          </>
        }
        description="How we handle account information, wellness data, and optional professional consultations."
      >
        <LegalCard>
          <p className="text-sm text-[#806A79]">
            Last updated: December 9, 2026
          </p>

          <LegalSection title="Overview">
            <p>
              {BRAND_NAME} provides AI-powered emotional wellness tools and
              optional licensed psychologist consultations. This policy explains
              what information we collect to operate the service and how we
              protect it.
            </p>
          </LegalSection>

          <LegalSection title="Information we collect">
            <p>
              Account details such as name and email, profile preferences,
              wellness activity progress, mood entries, conversation history
              with the AI assistant, and booking details when you schedule a
              psychologist session.
            </p>
            <p>
              If you use the contact form or join our newsletter, we store your
              name, email address and message so we can reply or send you
              updates. You can ask us to remove your newsletter address at any
              time.
            </p>
            <p>
              Camera-based mood detection runs on your device, in your browser.
              Video from your camera is not uploaded to our servers; only the
              mood result you choose to save is stored.
            </p>
          </LegalSection>

          <LegalSection title="How we use information">
            <p>
              We use your information to provide personalized wellness support,
              save progress, improve product reliability and safety, enable
              optional consultations, and communicate important account or
              service updates.
            </p>
          </LegalSection>

          <LegalSection title="Sharing">
            <p>
              We do not sell your personal information. We share data only with
              service providers that run parts of the service for us, or when
              required by law:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                AI model providers, reached through OpenRouter: the messages you
                send to the AI companion are processed by a third-party language
                model to generate replies.
              </li>
              <li>
                Cloudinary: stores profile and AI companion images you upload.
              </li>
              <li>
                SMS provider (TextBee): sends safety alerts to the emergency
                contacts you add, only after you give consent in Emergency
                settings.
              </li>
              <li>
                Email provider: sends password resets and replies to your
                messages.
              </li>
              <li>Google: only if you choose to sign in with Google.</li>
              <li>
                Google Analytics: only if you accept analytics cookies. It
                records visits to public pages and counts of sign-ups and
                assessment starts. It never receives your conversations, mood
                entries, assessment names, answers or results, and advertising
                features are off. See our{" "}
                <Link
                  href="/cookies"
                  className="font-semibold text-[#B74783] hover:underline"
                >
                  Cookie Policy
                </Link>
                .
              </li>
              <li>
                Hosting and database providers that store your account data.
              </li>
            </ul>
            <p>
              Emergency contact features only notify contacts you configure,
              according to the permissions and workflows available in Emergency
              settings.
            </p>
          </LegalSection>

          <LegalSection title="Your choices">
            <p>
              You can update profile information in your account, manage
              emergency contacts, accept or withdraw analytics consent at any
              time from Cookie settings, and request account-related changes
              through the Contact or Help pages. Some data is retained as needed
              for security, legal, or service continuity reasons.
            </p>
          </LegalSection>

          <LegalSection title="Important note">
            <p>
              {BRAND_NAME} is a wellness platform and does not replace emergency
              services or clinical care. If you are in immediate danger, contact
              local emergency services right away.
            </p>
          </LegalSection>
        </LegalCard>
      </InfoPageShell>
    </>
  );
}
