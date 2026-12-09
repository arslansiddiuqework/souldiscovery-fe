import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ASSESSMENT_PAGES } from "@/lib/content/assessment-pages";

/**
 * Plain links to every assessment landing page, so people and search engines
 * can reach each page without JavaScript (the cards above open a modal).
 */
export function AssessmentDirectory({
  exclude,
  title = "All self-check assessments",
  className = "",
}: {
  exclude?: string;
  title?: string;
  className?: string;
}) {
  const pages = Object.values(ASSESSMENT_PAGES).filter((p) => p.slug !== exclude);
  const live = pages.filter((p) => !p.comingSoon);
  const soon = pages.filter((p) => p.comingSoon);

  const List = ({ items }: { items: typeof pages }) => (
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {items.map((p) => (
        <li key={p.slug}>
          <Link
            href={`/assessments/${p.slug}`}
            className="group flex items-center justify-between gap-3 rounded-xl border border-[#EADCE5] bg-white/80 px-4 py-3 text-[15px] font-medium text-[#49263D] transition hover:border-[#D9B8CB] hover:bg-white"
          >
            {p.shortName ?? p.h1}
            <ArrowRight className="h-4 w-4 shrink-0 text-[#B74783] transition group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <nav aria-label={title} className={className}>
      <h2 className="text-xl font-bold text-[#49263D]">{title}</h2>
      {live.length > 0 ? (
        <>
          <h3 className="mt-4 text-sm font-semibold uppercase tracking-wide text-[#B74783]">Available now, free</h3>
          <List items={live} />
        </>
      ) : null}
      {soon.length > 0 ? (
        <>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-[#806A79]">Coming soon</h3>
          <List items={soon} />
        </>
      ) : null}
    </nav>
  );
}
