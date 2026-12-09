import type { Metadata } from "next";
import Link from "next/link";
import { InfoPageShell } from "@/components/marketing/info-page-shell";

export const metadata: Metadata = {
  title: "Page not found",
};

const LINKS = [
  { href: "/", label: "Home", text: "Start from the beginning." },
  { href: "/assessments", label: "Self-check assessments", text: "Short check-ins for stress, sleep and mood." },
  { href: "/features", label: "Features", text: "See what Soul Discovery can do." },
  { href: "/help", label: "Help Center", text: "Answers and ways to reach us." },
];

export default function NotFound() {
  return (
    <InfoPageShell
      badge="404"
      title={
        <>
          We couldn&apos;t find <span className="text-gradient-brand">that page</span>
        </>
      }
      description="The link may be old or mistyped. Here are some places to go instead."
    >
      <ul className="mx-auto grid max-w-3xl gap-4 sm:grid-cols-2">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block h-full rounded-2xl border border-[#EADCE5] bg-white/80 p-5 shadow-sm transition hover:border-[#B74783]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B74783]"
            >
              <span className="block text-base font-bold text-[#49263D]">{link.label}</span>
              <span className="mt-1 block text-sm text-[#795A70]">{link.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-[#806A79]">
        If you are in crisis, call or text 988 in the US or Canada, 116 123 (Samaritans) in the UK or
        Ireland, or 112 in the EU.
      </p>
    </InfoPageShell>
  );
}
