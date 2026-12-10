# Clinician reviewer: brief, shortlist and outreach (Week 2, Days 8–10)

Condition-related assessment pages stay `noindex` until a named, licensed clinician reviews them; four everyday check-ins are already open to search, labeled "Not clinically reviewed" (see `lib/content/assessment-pages.ts`). This doc is everything needed to find that person.

## What the reviewer does

- Reads each assessment page (5 now, 17 eventually) and, later, health articles.
- Checks for: factual accuracy, safe wording, honest limits ("not a diagnosis"), correct crisis advice, and that sources support the claims.
- Approves in writing (email is fine), or sends changes.
- Agrees to be named on the page with their credentials and the review date.
- Time: about 20–30 minutes per assessment page; 45–60 minutes per article.

## Who qualifies

A currently licensed mental health professional, ideally one of:
- Licensed clinical psychologist (PhD/PsyD), US or Canada
- Licensed professional counselor (LPC/LCPC) or clinical social worker (LCSW), US
- HCPC-registered clinical or counselling psychologist, UK
- Psychiatrist or GP with mental health experience

Licence must be verifiable on a public register (state board, CPA/provincial college, HCPC, GMC).

## Where to look (in order)

1. **Psychologists already on Soul Discovery.** The platform offers licensed psychologist sessions. Asking one of them is fastest and they already know the product.
2. **Your own network:** advisors, investors, friends of the team in clinical practice.
3. **Freelance medical reviewers:** Kolabtree and Upwork both list licensed psychologists who do paid content review. Ask to see their licence number before hiring.
4. **University psychology departments:** postdocs and clinical faculty sometimes review for a fee or an acknowledgement.

## Budget guide

Freelance clinical content review typically costs about $50–150 per page, depending on credentials and turnaround. A retainer for ongoing articles is usually cheaper per page.

## Outreach email (draft — needs your approval before sending)

> **Subject:** Paid review of 5 short mental-wellness self-check pages
>
> Hi [Name],
>
> I run Soul Discovery (souldiscovery.online), a mental wellness app with free, non-diagnostic self-check-ins for stress, sleep, anger and daily wellbeing.
>
> We'd like a licensed clinician to review our assessment pages. Four everyday check-ins are already public and labeled as not clinically reviewed; we're keeping the condition-related pages out of search engines until they've been reviewed. Each page is about 600 words: what the check-in covers, who it's for, what it can't tell you, FAQs, crisis lines and sources (NHS, NIMH, WHO, APA). We're asking you to check accuracy and safety, suggest changes, and, if you're happy, be credited as the reviewer with your name, credentials and the review date.
>
> It's 5 pages to start (roughly 2–3 hours in total), with about 12 more and some articles over the next two months. We'd pay [rate] per page.
>
> Would you be open to it? I can send the pages as a document or a private link.
>
> Thanks,
> [Your name]
> [Role], Soul Discovery

## When someone agrees

Send Claude their name, credentials (as they want them shown) and the review date for each page. Claude will fill in `review` in `lib/content/assessment-pages.ts`. That switches indexing on, adds "Reviewed by", and adds the page to the sitemap.
