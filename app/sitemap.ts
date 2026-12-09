import type { MetadataRoute } from "next";
import { PUBLIC_ROUTES, SITE_URL } from "@/lib/site";
import { reviewedAssessmentSlugs } from "@/lib/content/assessment-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const core = PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  // Assessment pages are listed only once clinically reviewed (indexable).
  const assessments = reviewedAssessmentSlugs().map((slug) => ({
    url: `${SITE_URL}/assessments/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...core, ...assessments];
}
