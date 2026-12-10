import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { pageMetadata } from "@/lib/site";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { LegalCard, LegalSection } from "@/components/marketing/legal-content";
import { BRAND_NAME } from "@/lib/branding";

export const metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How Soul Discovery writes, sources and reviews its self-check assessments and mental wellness content.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <>
      <BreadcrumbJsonLd name="Editorial Policy" path="/editorial-policy" />
      <InfoPageShell
        badge="Editorial Policy"
        title={
          <>
            How we create <span className="text-gradient-brand">trustworthy content</span>
          </>
        }
        description="Mental health information should be accurate, honest about its limits and easy to understand. This is how we work toward that."
      >
        <LegalCard>
          <p className="text-sm text-[#806A79]">Last updated: December 11, 2026</p>

          <LegalSection title="What our content is (and isn't)">
            <p>
              {BRAND_NAME} offers self-reflection tools and general wellness information. Our check-ins and
              articles are not medical advice and can&apos;t diagnose any condition. Every assessment page says
              this clearly and suggests talking to a doctor or licensed mental health professional when that is
              the right next step.
            </p>
          </LegalSection>

          <LegalSection title="Sources">
            <p>
              We base health information on reputable public sources, such as national health services (for
              example the NHS), government health institutes (for example NIMH and NIH), the World Health
              Organization and professional bodies (for example the American Psychological Association). Each
              assessment page and article lists the sources it relies on, with links.
            </p>
          </LegalSection>

          <LegalSection title="Clinical review">
            <p>
              Some of our pages have not been reviewed by a licensed clinician. Those pages are labeled
              &ldquo;Not clinically reviewed&rdquo;. Pages that have been reviewed show the reviewer&apos;s name,
              credentials and the review date.
            </p>
            <p>
              Everyday self-care content, such as stress, sleep and journaling, may appear in search results
              before a clinician has reviewed it. Content about mental health conditions and other higher-risk
              topics is kept out of search engines until review is complete.
            </p>
          </LegalSection>

          <LegalSection title="Assessments and licensing">
            <p>
              Our live check-ins are original {BRAND_NAME} reflections. They are labeled as non-diagnostic and have
              not been clinically validated. Assessments based on established screening instruments are only
              released after we have confirmed the instrument version, scoring rules, licensing and attribution
              requirements. Until then they are listed as &ldquo;coming soon&rdquo; and cannot be started.
            </p>
          </LegalSection>

          <LegalSection title="Safety">
            <p>
              Content about difficult topics includes crisis information: 988 (call or text) in the US and Canada,
              Samaritans on 116 123 in the UK and Ireland, and 112 in the EU. {BRAND_NAME} is not an emergency
              service.
            </p>
          </LegalSection>

          <LegalSection title="Updates and corrections">
            <p>
              We review content regularly and show a &ldquo;last updated&rdquo; date on each page. If you spot an
              error, please tell us through the <Link href="/contact" className="underline">contact page</Link> and
              we will review it promptly.
            </p>
          </LegalSection>

          <LegalSection title="Independence">
            <p>
              We don&apos;t accept payment to include or change health information, and we don&apos;t run
              advertising on our pages.
            </p>
          </LegalSection>
        </LegalCard>
      </InfoPageShell>
    </>
  );
}
