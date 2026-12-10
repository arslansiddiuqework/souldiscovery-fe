import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { ArticleBody } from "@/components/blog/article-body";
import { CrisisLines } from "@/components/support/crisis-lines";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { BRAND_NAME } from "@/lib/branding";
import { ARTICLES, AUTHORS, getArticle, isArticleIndexable, readingMinutes } from "@/lib/content/blog";
import { ASSESSMENT_PAGES } from "@/lib/content/assessment-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  const base = pageMetadata({
    title: article.seoTitle,
    description: article.metaDescription,
    path: `/blog/${article.slug}`,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.publishedOn,
      modifiedTime: article.updatedOn,
    },
    // YMYL: higher-risk articles stay out of search until a clinician reviews them.
    robots: isArticleIndexable(article) ? undefined : { index: false, follow: true },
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

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticle(params.slug);
  if (!article) notFound();
  const author = AUTHORS[article.authorSlug];
  const url = `${SITE_URL}/blog/${article.slug}`;
  const authorUrl = `${SITE_URL}/blog/authors/${author.slug}`;

  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedOn,
    dateModified: article.updatedOn,
    mainEntityOfPage: url,
    articleSection: article.category,
    author: { "@type": "Organization", name: author.name, url: authorUrl },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(article.review
      ? { reviewedBy: { "@type": "Person", name: article.review.reviewerName, jobTitle: article.review.credentials } }
      : {}),
    citation: article.sources.map((s) => s.url),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: url },
    ],
  };
  const faqData = article.faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      }
    : null;

  const related = article.relatedAssessments
    .map((slug) => ASSESSMENT_PAGES[slug])
    .filter(Boolean);

  return (
    <div className="page-shell relative text-[#49263D]">
      <JsonLd data={articleData} />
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
                <Link href="/blog" className="hover:underline">Guides</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="font-medium text-[#49263D]">{article.category}</li>
            </ol>
          </nav>

          <header>
            <span className="text-[13px] font-bold uppercase tracking-[0.16em] text-[#B74783]">{article.category}</span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#49263D] md:text-[2.6rem] md:leading-tight">
              {article.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#795A70]">{article.summary}</p>
            <p className="mt-5 text-sm text-[#806A79]">
              By{" "}
              <Link href={`/blog/authors/${author.slug}`} className="font-semibold text-[#49263D] underline-offset-2 hover:underline">
                {author.name}
              </Link>{" "}
              · Updated {formatDate(article.updatedOn)} · {readingMinutes(article.body)} min read
            </p>
            <p className="mt-1 text-sm text-[#806A79]">
              {article.review ? (
                <>
                  Medically reviewed by{" "}
                  <span className="font-semibold text-[#49263D]">{article.review.reviewerName}</span>,{" "}
                  {article.review.credentials}, on {formatDate(article.review.reviewedOn)}
                </>
              ) : (
                <>
                  Not clinically reviewed.{" "}
                  <Link href="/editorial-policy" className="underline underline-offset-2">How we review content</Link>
                </>
              )}
            </p>
          </header>

          <div className="mt-6 rounded-2xl border border-[#EADCE5] bg-white/80 px-5 py-4 text-sm text-[#5E4456]">
            This article is for general information and isn&apos;t medical advice. If you&apos;re worried about your
            mental health, talk to a doctor or licensed mental health professional.
          </div>

          <div className="mt-4">
            <ArticleBody markdown={article.body} />
          </div>

          {related.length > 0 ? (
            <section className="mt-12 rounded-3xl border border-[#EADCE5] bg-white/85 p-6">
              <h2 className="text-xl font-bold text-[#49263D]">Free self-checks</h2>
              <ul className="mt-3 divide-y divide-[#EADCE5]">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/assessments/${p.slug}`}
                      className="group flex items-center justify-between gap-3 py-3 text-[#49263D]"
                    >
                      <span>
                        <span className="block font-semibold">{p.h1}</span>
                        <span className="block text-sm text-[#806A79]">{p.metaDescription}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#B74783] transition group-hover:translate-x-0.5" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {article.faqs.length > 0 ? (
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-[#49263D]">Frequently asked questions</h2>
              <div className="mt-4 divide-y divide-[#EADCE5] rounded-2xl border border-[#EADCE5] bg-white/80">
                {article.faqs.map((f) => (
                  <details key={f.question} className="p-4">
                    <summary className="cursor-pointer font-semibold text-[#49263D]">{f.question}</summary>
                    <p className="mt-2 text-[#5E4456]">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          <CrisisLines className="mt-12" />

          <footer className="mt-10 border-t border-[#EADCE5] pt-6 text-sm text-[#806A79]">
            <h2 className="font-semibold text-[#49263D]">Sources</h2>
            <ul className="mt-2 space-y-1">
              {article.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    {s.title}
                  </a>{" "}
                  ({s.publisher})
                </li>
              ))}
            </ul>
            <p className="mt-4">
              Spotted an error? <Link href="/contact" className="underline">Let us know</Link>. Read the{" "}
              <Link href="/editorial-policy" className="underline">{BRAND_NAME} editorial policy</Link>.
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
