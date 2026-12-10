/**
 * Blog articles. Each article lives in lib/content/articles/<slug>.ts and is
 * registered here. Bodies are Markdown (rendered with react-markdown).
 *
 * YMYL rule, same as assessment pages: an article is only indexable and
 * listed in the sitemap once `review` names a licensed clinician, or if it is
 * on the low-risk list (INDEXABLE_WITHOUT_REVIEW).
 */
import type { AssessmentReview, AssessmentSource } from "@/lib/content/assessment-pages";
import { anxietyStressWorry } from "@/lib/content/articles/anxiety-vs-stress-vs-worry";
import { signsOfStress } from "@/lib/content/articles/signs-of-stress";
import { sleepQuality } from "@/lib/content/articles/sleep-quality";
import { isAiTherapySafe } from "@/lib/content/articles/is-ai-therapy-safe";
import { burnoutVsStress } from "@/lib/content/articles/burnout-vs-stress";
import { lowMoodVsDepression } from "@/lib/content/articles/low-mood-vs-depression";
import { journalingPrompts } from "@/lib/content/articles/journaling-prompts";
import { groundingTechnique } from "@/lib/content/articles/grounding-technique";
import { stopOverthinking } from "@/lib/content/articles/stop-overthinking";
import { angerIssues } from "@/lib/content/articles/anger-issues";

export type Author = {
  slug: string;
  name: string;
  /** Shown under the name */
  role: string;
  bio: string[];
};

export type Article = {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  title: string;
  /** One- or two-sentence summary shown on cards and under the title */
  summary: string;
  category: string;
  authorSlug: string;
  review: AssessmentReview | null;
  /** ISO dates */
  publishedOn: string;
  updatedOn: string;
  /** Markdown */
  body: string;
  /** Assessment slugs to promote at the end of the article */
  relatedAssessments: string[];
  faqs: { question: string; answer: string }[];
  sources: AssessmentSource[];
};

export const AUTHORS: Record<string, Author> = {
  "editorial-team": {
    slug: "editorial-team",
    name: "Soul Discovery Editorial Team",
    role: "Mental wellness writers and editors",
    bio: [
      "The Soul Discovery editorial team writes our guides and self-check pages. We base every article on public health sources such as the NHS, NIMH and the World Health Organization, and link to them so you can check our work.",
      "Articles that a licensed clinician has reviewed show the reviewer's name, credentials and review date. Articles that haven't been reviewed say so. Read our editorial policy to learn how we work.",
    ],
  },
};

export const ARTICLES: Article[] = [signsOfStress, anxietyStressWorry, sleepQuality, isAiTherapySafe, burnoutVsStress, lowMoodVsDepression, journalingPrompts, groundingTechnique, stopOverthinking, angerIssues];

export function getArticle(slug: string) {
  return ARTICLES.find((a) => a.slug === slug);
}

/** Everyday self-care guides that may be indexed before clinical review. */
const INDEXABLE_WITHOUT_REVIEW = new Set(
  [signsOfStress, sleepQuality, burnoutVsStress, groundingTechnique, journalingPrompts, stopOverthinking].map(
    (a) => a.slug
  )
);

/** Whether search engines may index this article. */
export function isArticleIndexable(article: Article): boolean {
  return Boolean(article.review) || INDEXABLE_WITHOUT_REVIEW.has(article.slug);
}

/** Slugs of the articles listed in the sitemap. */
export function indexableArticleSlugs() {
  return ARTICLES.filter(isArticleIndexable).map((a) => a.slug);
}

export function readingMinutes(body: string) {
  return Math.max(1, Math.round(body.split(/\s+/).length / 220));
}
