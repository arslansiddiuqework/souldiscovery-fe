# Improving pages close to page one (positions 8–30)

Status, December 10, 2026: **not run yet.** Search Console isn't signed in on this machine, so there was no ranking data to use. It's also too early: only the 13 core pages are indexable, because every assessment page and guide stays noindex until clinician review.

Run this once Search Console has at least 4 weeks of data after the reviewed pages go into the sitemap.

## 1. Pull the data (about 5 minutes, ⚑ needs your Search Console sign-in)

Search Console → Performance → Search results → last 28 days → turn on **Average position** and **CTR** → **Pages** tab, then the **Queries** tab for each page. Export to Sheets.

Keep the rows where:
- average position is between 8 and 30
- impressions are at least 50 in 28 days (fewer is noise)

## 2. Choose a fix for each page

| What you see | Likely cause | Fix |
|---|---|---|
| Position 8–12, CTR below 2% | Title or snippet doesn't match the query | Rewrite `seoTitle` and `metaDescription` to lead with the query's wording. Keep the title under 60 characters. |
| Position 10–20 for a question query ("what is…", "how to…") | No direct answer | Add a 40–60 word answer right under the H1, and add the question to `faqs` |
| Position 15–30, the page covers it only in passing | Thin coverage | Add an H2 section on that query, with a source |
| Several of our pages rank for the same query | Pages competing with each other | Choose one page to rank. Point links from the others to it with the query as anchor text, and trim the overlap. |
| Good content, few internal links | Weak internal linking | Link to it from 2–3 related guides and the matching assessment page |

## 3. Rules

- Change one thing per page, then wait 2–3 weeks before judging the result.
- Update `updatedOn` (articles) or `lastUpdated` (assessment pages) only when the content really changed.
- A substantive change to health content needs the clinician to review it again (see `docs/seo/clinician-reviewer.md`).
- Log each change below so the Day 50 review can compare before and after.

## Change log

| Date | Page | Query | Position / CTR before | Change | Position / CTR after (3 weeks) |
|---|---|---|---|---|---|
| | | | | | |
