/** Canonical site URL and shared SEO helpers. */
import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/branding";

const PRODUCTION_URL = "https://www.souldiscovery.online";

/**
 * Absolute origin used for canonical URLs, Open Graph, robots and sitemap.
 * Set NEXT_PUBLIC_APP_URL per environment; production falls back to the live
 * domain so social previews never point at localhost.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL?.trim() ||
  (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")
).replace(/\/+$/, "");

export const SOCIAL_PROFILES = [
  "https://www.pinterest.com/souldiscoveryonline/",
  "https://www.facebook.com/profile.php?id=61595366133399",
  "https://www.youtube.com/channel/UC-xgLfJoANshKbaerRYER7Q",
  "https://www.instagram.com/souldiscoveryonline/",
  "https://x.com/Souldiscovery_1",
];

/** Public, indexable routes (used by the sitemap). */
export const PUBLIC_ROUTES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/features", priority: 0.9, changeFrequency: "monthly" },
  { path: "/assessments", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/help", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
];

/** Signed-in app areas: kept out of search results. */
export const PRIVATE_ROUTE_PREFIXES = [
  "/dashboard",
  "/profile",
  "/progress",
  "/settings",
  "/therapy",
  "/todo",
  "/wellness-plan",
  "/assessments/results",
  "/voice-test",
  "/api",
];

/** Metadata for a public page: title, description, canonical, social cards. */
export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${input.title} | ${BRAND_NAME}`;
  return {
    title: input.title,
    description: input.description,
    alternates: { canonical: input.path },
    openGraph: { title: fullTitle, description: input.description, url: input.path },
    twitter: { title: fullTitle, description: input.description },
  };
}

/** Metadata for a signed-in screen: a tab title, never indexed. */
export function privateMetadata(title: string): Metadata {
  return { title, robots: { index: false, follow: false } };
}
