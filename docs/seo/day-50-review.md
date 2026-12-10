# Day 50 review: baseline, December 11, 2026

The 50 days of work were finished early, so this is a starting baseline, not a result. Search Console holds only two days of search data, and the low-risk pages opened to search today. Repeat the review on **January 8, 2027** and **February 5, 2027**.

## Numbers

| Measure | Dec 11, 2026 | Jan 8, 2027 | Feb 5, 2027 |
|---|---|---|---|
| Search clicks | 0 | | |
| Search impressions | 9 | | |
| Average position | 46.2 | | |
| Pages indexed by Google | 10 (3 not indexed, all redirects) | | |
| URLs in the sitemap | 24 (read successfully Dec 11) | | |
| Active users, last 7 days | 2 | | |
| Views, last 7 days | 32 | | |
| Sessions, last 7 days | 5 (4 direct, 1 unassigned) | | |
| Sessions from organic search | 0 | | |
| Key events | 0 (none set up, see below) | | |
| Backlinks | Search Console still processing | | |

Search data covers December 7–8. The only queries shown are "soul discovery mental health counseling" (7 impressions, position 53.9) and "soul discovery" (1 impression, position 29). All impressions are for the home page.

Analytics counts only visitors who accept cookies, so it undercounts. Both users are in Pakistan, outside the target markets, so treat them as probably our own team.

## What is live

- 49 pages reachable by crawling; no broken links.
- Indexable: 13 core pages, 4 everyday check-ins, 6 self-care guides, the guide index and the author page.
- Held back until a clinician reviews them: 12 condition-related assessment pages and 4 guides (anxiety, AI therapy safety, low mood, anger).
- Indexing requested for the anger check-in on December 11; it was "Discovered, currently not indexed".

## Lighthouse (mobile, home page)

| | Live, before fixes | Local build, after fixes |
|---|---|---|
| Performance | 57–95 over 4 runs | 91–92 over 3 runs |
| Accessibility | 97 | 100 |
| SEO | 92 | 100 |

The two columns ran on different servers, so don't compare performance directly. What changed is the cause of the bad runs: the background animation re-measured the page on every frame, and Google's sign-in script loaded on every page.

## Positions 8–30

Nothing to improve yet. "soul discovery" at position 29 is the only query in range, with a single impression. See `striking-distance.md`.

## What to do next, in order

1. Clinician review. It unlocks 16 held-back pages, the university outreach and the rtor.org article.
2. In Google Analytics, mark `sign_up` and `assessment_start` as key events, and link Search Console. Until then, sign-ups and check-in starts aren't counted as goals.
3. Get the first outside links: Product Hunt and the remaining directories.
