import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, ListChecks, ShieldCheck, Users } from "lucide-react";
import { getBackendApiUrl } from "@/lib/getBackendUrl";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { BRAND_NAME } from "@/lib/branding";
import { ASSESSMENT_PAGES, isAssessmentIndexable, type AssessmentPageContent } from "@/lib/content/assessment-pages";
import { JsonLd } from "@/components/seo/json-ld";
import { CrisisLines } from "@/components/support/crisis-lines";
import { AssessmentDirectory } from "@/components/assessments/assessment-directory";

/** Re-check the catalog (status, question count) at most once an hour. */
export const revalidate = 3600;

type CatalogAssessment = {
  slug: string;
  title: string;
  shortDescription: string;
  status: "published" | "coming_soon" | string;
  estimatedMinutes?: number;
  questionCount?: number;
  audience?: string;
  referencePeriod?: string | null;
  whatItExplores?: string[];
  whatHappensAfter?: string[];
};

async function getAssessment(slug: string): Promise<CatalogAssessment | "missing" | null> {
  try {
    const res = await fetch(getBackendApiUrl(`/api/assessments/${encodeURIComponent(slug)}`), {
      next: { revalidate: 3600 },
    });
    if (res.status === 404) return "missing";
    if (!res.ok) return null;
    const data = (await res.json()) as { assessment?: CatalogAssessment };
    return data.assessment ?? null;
  } catch {
    return null;
  }
}

/** Content for slugs without editorial copy: built from catalog data only. */
function fallbackContent(a: CatalogAssessment): AssessmentPageContent {
  return {
    slug: a.slug,
    seoTitle: a.title,
    metaDescription: a.shortDescription,
    eyebrow: "Self-check assessment",
    h1: a.title,
    intro: [a.shortDescription],
    whoItsFor: a.audience ? [a.audience] : [],
    limits: ["This is a self-reflection tool, not a diagnosis."],
    faqs: [],
    sources: [],
    review: null,
    lastUpdated: "",
  };
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const content = ASSESSMENT_PAGES[params.slug];
  const catalog = content ? null : await getAssessment(params.slug);
  const page =
    content ?? (catalog && catalog !== "missing" ? fallbackContent(catalog) : null);
  if (!page) return { title: "Assessment", robots: { index: false } };

  return {
    ...pageMetadata({
      title: page.seoTitle,
      description: page.metaDescription,
      path: `/assessments/${page.slug}`,
    }),
    // The /assessments layout sets a plain title, which drops the root
    // "%s | Soul Discovery" template for children, so set it in full here.
    title: { absolute: `${page.seoTitle} | ${BRAND_NAME}` },
    // YMYL: higher-risk pages stay out of search until a clinician reviews them.
    robots: isAssessmentIndexable(page) ? undefined : { index: false, follow: true },
  };
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function AssessmentLandingPage({ params }: { params: { slug: string } }) {
  const catalogResult = await getAssessment(params.slug);
  const content = ASSESSMENT_PAGES[params.slug];
  if (catalogResult === "missing" && !content) notFound();
  const catalog = catalogResult && catalogResult !== "missing" ? catalogResult : null;
  const page = content ?? (catalog ? fallbackContent(catalog) : null);
  if (!page) notFound();

  const isLive = catalog ? catalog.status === "published" : false;
  const path = `/assessments/${page.slug}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Self-Check Assessments", item: `${SITE_URL}/assessments` },
      { "@type": "ListItem", position: 3, name: catalog?.title ?? page.h1, item: `${SITE_URL}${path}` },
    ],
  };
  const faqData =
    page.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: page.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const facts = [
    catalog?.estimatedMinutes && isLive
      ? { icon: Clock, label: `About ${catalog.estimatedMinutes} minutes` }
      : null,
    catalog?.questionCount && isLive ? { icon: ListChecks, label: `${catalog.questionCount} questions` } : null,
    catalog?.audience ? { icon: Users, label: catalog.audience } : null,
    isLive ? { icon: ShieldCheck, label: "Free, no account needed" } : null,
  ].filter(Boolean) as { icon: typeof Clock; label: string }[];

  return (
    <div className="page-shell relative text-[#49263D]">
      <JsonLd data={breadcrumb} />
      {faqData ? <JsonLd data={faqData} /> : null}

      <div className="container-app section-padding relative z-10">
        <article className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-[#806A79]">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/assessments" className="hover:underline">Assessments</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-[#49263D]">
                {catalog?.title ?? page.h1}
              </li>
            </ol>
          </nav>

          <header>
            <h1 className="text-3xl font-bold tracking-tight text-[#49263D] md:text-[2.6rem] md:leading-tight">
              <span className="mb-3 block text-[13px] font-bold uppercase tracking-[0.16em] text-[#B74783] md:text-sm">
                {page.eyebrow}
              </span>
              {page.h1}
            </h1>

            {!isLive && catalog?.status === "coming_soon" ? (
              <p className="mt-4 inline-flex rounded-full bg-[#EDE5FF] px-3 py-1 text-sm font-semibold text-[#6D5BD0]">
                Coming soon: pending licensing and clinical review
              </p>
            ) : null}

            {facts.length > 0 ? (
              <ul className="mt-5 flex flex-wrap gap-2">
                {facts.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#EADCE5] bg-white/80 px-3 py-1 text-sm text-[#5E4456]"
                  >
                    <Icon className="h-4 w-4 text-[#B74783]" aria-hidden />
                    {label}
                  </li>
                ))}
              </ul>
            ) : null}
          </header>

          <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-[#5E4456]">
            {page.intro.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {isLive ? (
              <Link
                href={`/assessments?learn=${encodeURIComponent(page.slug)}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#B74783] px-6 font-semibold text-white shadow-[0_10px_28px_rgba(183,71,131,0.28)] transition hover:bg-[#A63F79] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B74783] focus-visible:ring-offset-2"
              >
                Start the check-in
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            ) : (
              <Link
                href="/assessments"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#B74783] px-6 font-semibold text-white transition hover:bg-[#A63F79]"
              >
                Browse available check-ins
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            )}
            {isLive ? (
              <span className="text-sm text-[#806A79]">Not a diagnosis. You can skip any question.</span>
            ) : null}
          </div>

          {isLive && catalog?.whatItExplores?.length ? (
            <section className="mt-10">
              <h2 className="text-xl font-bold text-[#49263D]">What the check-in covers</h2>
              {catalog.referencePeriod ? (
                <p className="mt-1 text-sm text-[#806A79]">Questions are about: {catalog.referencePeriod.replace(/\.$/, "").toLowerCase()}.</p>
              ) : null}
              <ul className="mt-3 space-y-2">
                {catalog.whatItExplores.map((item) => (
                  <li key={item} className="flex gap-2 text-[#5E4456]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B74783]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {page.whoItsFor.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-xl font-bold text-[#49263D]">Who it&apos;s for</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[#5E4456]">
                {page.whoItsFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="mt-10 rounded-2xl border border-[#EADCE5] bg-white/80 p-5">
            <h2 className="text-xl font-bold text-[#49263D]">What it can&apos;t tell you</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[#5E4456]">
              {page.limits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          {page.faqs.length > 0 ? (
            <section className="mt-10">
              <h2 className="text-xl font-bold text-[#49263D]">Frequently asked questions</h2>
              <div className="mt-3 divide-y divide-[#EADCE5] rounded-2xl border border-[#EADCE5] bg-white/80">
                {page.faqs.map((f) => (
                  <details key={f.question} className="group p-4">
                    <summary className="cursor-pointer list-none font-semibold text-[#49263D] marker:hidden">
                      {f.question}
                    </summary>
                    <p className="mt-2 text-[#5E4456]">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <AssessmentDirectory exclude={page.slug} title="More self-checks" className="mt-10" />

          <CrisisLines className="mt-10" />

          <footer className="mt-10 border-t border-[#EADCE5] pt-6 text-sm text-[#806A79]">
            {page.review ? (
              <p>
                Reviewed by <span className="font-semibold text-[#49263D]">{page.review.reviewerName}</span>,{" "}
                {page.review.credentials}, on {formatDate(page.review.reviewedOn)}.
              </p>
            ) : (
              <p>
                Not clinically reviewed. If a licensed clinician reviews this page, we&apos;ll show their name and the
                review date here. See our <Link href="/editorial-policy" className="underline">editorial policy</Link>.
              </p>
            )}
            {page.lastUpdated ? <p className="mt-1">Last updated {formatDate(page.lastUpdated)}.</p> : null}
            {page.sources.length > 0 ? (
              <div className="mt-4">
                <h2 className="font-semibold text-[#49263D]">Sources</h2>
                <ul className="mt-2 space-y-1">
                  {page.sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                        {s.title}
                      </a>{" "}
                      ({s.publisher})
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </footer>
        </article>
      </div>
    </div>
  );
}
