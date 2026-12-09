import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { pageMetadata } from "@/lib/site";
import { ARTICLES, AUTHORS, readingMinutes, reviewedArticleSlugs } from "@/lib/content/blog";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Mental Wellness Guides",
    description:
      "Clear, sourced guides on stress, anxiety, sleep and everyday mental wellness from the Soul Discovery editorial team.",
    path: "/blog",
  }),
  // Keep the index out of search until at least one article is clinically reviewed.
  robots: reviewedArticleSlugs().length > 0 ? undefined : { index: false, follow: true },
};

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  const articles = [...ARTICLES].sort((a, b) => b.publishedOn.localeCompare(a.publishedOn));
  return (
    <>
      <BreadcrumbJsonLd name="Guides" path="/blog" />
      <InfoPageShell
        badge="Guides"
        title={
          <>
            Mental wellness <span className="text-gradient-brand">guides</span>
          </>
        }
        description="Plain-language guides on stress, anxiety, sleep and everyday well-being, based on trusted health sources."
      >
        <ul className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/blog/${a.slug}`}
                className="group flex h-full flex-col rounded-3xl border border-[#EADCE5] bg-white/85 p-6 shadow-[0_10px_30px_rgba(73,38,61,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(73,38,61,0.1)]"
              >
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#B74783]">{a.category}</span>
                <h2 className="mt-2 text-xl font-bold leading-snug text-[#49263D]">{a.title}</h2>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-[#795A70]">{a.summary}</p>
                <span className="mt-4 flex items-center justify-between text-sm text-[#806A79]">
                  <span>
                    {AUTHORS[a.authorSlug]?.name} · {readingMinutes(a.body)} min read · {formatDate(a.updatedOn)}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[#B74783] transition group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </InfoPageShell>
    </>
  );
}
