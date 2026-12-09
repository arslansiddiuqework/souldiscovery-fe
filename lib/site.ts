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
  { path: "/editorial-policy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/data-protection", priority: 0.3, changeFrequency: "yearly" },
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

/**
 * Site-wide share image, served by app/opengraph-image.tsx. Named explicitly
 * because a page's own openGraph/twitter metadata replaces the inherited
 * image (pages that export metadata from page.tsx would otherwise lose it).
 */
export const SHARE_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${BRAND_NAME}: Discover clarity. Find balance. Grow with confidence.`,
};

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
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: fullTitle,
      description: input.description,
      url: input.path,
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: input.description,
      images: [SHARE_IMAGE.url],
    },
  };
}

/** Metadata for a signed-in screen: a tab title, never indexed. */
export function privateMetadata(title: string): Metadata {
  // canonical: null drops the site-wide canonical (home page) inherited from
  // the root layout; private pages shouldn't point search engines anywhere.
  return { title, robots: { index: false, follow: false }, alternates: { canonical: null } };
}
