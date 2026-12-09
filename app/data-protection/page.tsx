import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { LegalCard, LegalSection } from "@/components/marketing/legal-content";
import { BRAND_NAME } from "@/lib/branding";

export const metadata = pageMetadata({
  title: "Data Protection",
  description:
    "How Soul Discovery protects your wellness data, your rights under GDPR and similar laws, and how to exercise them.",
  path: "/data-protection",
});

export default function DataProtectionPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Data Protection" path="/data-protection" />
      <InfoPageShell
        badge="Data Protection"
        title={
          <>
            Your data, <span className="text-gradient-brand">your rights</span>
          </>
        }
        description="A plain-language summary of how we protect your information. The Privacy Policy has the full details."
      >
        <LegalCard>
          <p className="text-sm text-[#806A79]">Last updated: December 9, 2026</p>

          <LegalSection title="Why this matters">
            <p>
              Mood entries, conversations and check-in answers are personal. Under laws such as the EU and UK GDPR,
              information about your mental health is treated as a special category of data that needs extra
              care. We collect only what we need to run the service, and we don&apos;t sell personal information.
            </p>
          </LegalSection>

          <LegalSection title="What we do to protect it">
            <ul className="list-disc space-y-1 pl-5">
              <li>All traffic to {BRAND_NAME} is encrypted with HTTPS.</li>
              <li>Passwords are stored as one-way hashes, never in plain text.</li>
              <li>
                Your sign-in session is kept in a secure, httpOnly cookie that scripts on the page can&apos;t read.
              </li>
              <li>Camera mood detection runs in your browser. Video is never uploaded to our servers.</li>
              <li>
                You can take our check-ins without an account. Answers are only saved if you are signed in and choose
                to save them.
              </li>
              <li>
                Analytics is off unless you accept it, never receives your conversations, mood entries, assessment
                names, answers or results, and its data is kept for 2 months.
              </li>
            </ul>
          </LegalSection>

          <LegalSection title="Who processes data for us">
            <p>
              We use a small number of service providers, such as hosting, database, email and AI model providers.
              They process data only to run parts of the service for us. The{" "}
              <Link href="/privacy" className="underline">Privacy Policy</Link> lists them.
            </p>
          </LegalSection>

          <LegalSection title="Your rights">
            <p>Depending on where you live, you can ask us to:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>give you a copy of the personal data we hold about you;</li>
              <li>correct information that is wrong or incomplete;</li>
              <li>delete your account and personal data;</li>
              <li>give you your data in a portable format;</li>
              <li>restrict or object to certain processing.</li>
            </ul>
            <p className="mt-2">
              You can withdraw consent for analytics at any time from Cookie settings in the footer. If you are in
              the EU or UK, you also have the right to complain to your local data protection authority.
            </p>
          </LegalSection>

          <LegalSection title="How to make a request">
            <p>
              Send us a message through the <Link href="/contact" className="underline">contact page</Link> from
              the email address on your account, and say what you would like us to do. We may ask you to confirm
              your identity before acting on a request.
            </p>
          </LegalSection>

          <LegalSection title="Keeping data">
            <p>
              We keep account data while your account is active. Some records may be kept longer where needed for
              security, legal or service-continuity reasons, as described in the Privacy Policy.
            </p>
          </LegalSection>
        </LegalCard>
      </InfoPageShell>
    </>
  );
}
