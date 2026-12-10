import type { MetadataRoute } from "next";
import { PUBLIC_ROUTES, SITE_URL } from "@/lib/site";
import { indexableAssessmentSlugs } from "@/lib/content/assessment-pages";
import { getArticle, indexableArticleSlugs } from "@/lib/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const core = PUBLIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
  // Assessment pages are listed only if search engines may index them.
  const assessments = indexableAssessmentSlugs().map((slug) => ({
    url: `${SITE_URL}/assessments/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  // Blog: index and articles only once at least one article is indexable.
  const indexableArticles = indexableArticleSlugs();
  const blog =
    indexableArticles.length > 0
      ? [
          { url: `${SITE_URL}/blog`, lastModified, changeFrequency: "weekly" as const, priority: 0.7 },
          ...indexableArticles.map((slug) => ({
            url: `${SITE_URL}/blog/${slug}`,
            lastModified: new Date(`${getArticle(slug)!.updatedOn}T00:00:00Z`),
            changeFrequency: "monthly" as const,
            priority: 0.7,
          })),
        ]
      : [];
  return [...core, ...assessments, ...blog];
}
