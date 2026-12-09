import type { MetadataRoute } from "next";
import { PUBLIC_ROUTES, SITE_URL } from "@/lib/site";
import { reviewedAssessmentSlugs } from "@/lib/content/assessment-pages";
import { getArticle, reviewedArticleSlugs } from "@/lib/content/blog";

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
  // Blog: index and articles only once at least one article is reviewed.
  const reviewedArticles = reviewedArticleSlugs();
  const blog =
    reviewedArticles.length > 0
      ? [
          { url: `${SITE_URL}/blog`, lastModified, changeFrequency: "weekly" as const, priority: 0.7 },
          ...reviewedArticles.map((slug) => ({
            url: `${SITE_URL}/blog/${slug}`,
            lastModified: new Date(`${getArticle(slug)!.updatedOn}T00:00:00Z`),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ]
      : [];
  return [...core, ...assessments, ...blog];
}
