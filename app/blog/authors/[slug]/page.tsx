import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { InfoPageShell } from "@/components/marketing/info-page-shell";
import { pageMetadata, SITE_URL } from "@/lib/site";
import { ARTICLES, AUTHORS, indexableArticleSlugs } from "@/lib/content/blog";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(AUTHORS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const author = AUTHORS[params.slug];
  if (!author) return {};
  return {
    ...pageMetadata({
      title: author.name,
      description: `Articles and guides by the ${author.name}, and how we write and review mental wellness content.`,
      path: `/blog/authors/${author.slug}`,
    }),
    robots: indexableArticleSlugs().length > 0 ? undefined : { index: false, follow: true },
  };
}

export default function AuthorPage({ params }: { params: { slug: string } }) {
  const author = AUTHORS[params.slug];
  if (!author) notFound();
  const articles = ARTICLES.filter((a) => a.authorSlug === author.slug);
  const url = `${SITE_URL}/blog/authors/${author.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url,
          mainEntity: {
            "@type": "Organization",
            name: author.name,
            url,
            parentOrganization: { "@id": `${SITE_URL}/#organization` },
          },
        }}
      />
      <InfoPageShell badge="Author" title={author.name} description={author.role}>
        <div className="mx-auto max-w-3xl space-y-4 rounded-3xl border border-[#EADCE5] bg-white/85 p-6 text-[16px] leading-relaxed text-[#5E4456]">
          {author.bio.map((p) => (
            <p key={p.slice(0, 30)}>{p}</p>
          ))}
          <p>
            <Link href="/editorial-policy" className="font-medium text-[#B74783] underline underline-offset-2">
              Read our editorial policy
            </Link>
          </p>
        </div>

        <section className="mx-auto mt-10 max-w-3xl">
          <h2 className="text-xl font-bold text-[#49263D]">Articles</h2>
          <ul className="mt-3 space-y-3">
            {articles.map((a) => (
              <li key={a.slug}>
                <Link href={`/blog/${a.slug}`} className="font-semibold text-[#49263D] underline-offset-2 hover:underline">
                  {a.title}
                </Link>
                <p className="text-sm text-[#806A79]">{a.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      </InfoPageShell>
    </>
  );
}
