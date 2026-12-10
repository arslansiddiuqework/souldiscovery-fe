# Week 3 launch: indexing checklist and social drafts (Day 21)

Nothing here is posted or submitted. Every item needs your approval first.

## What's live and what's waiting

| Page | Status | Indexable? |
|---|---|---|
| 4 live assessment pages (stress, sleep, anger, daily well-being) | Published | Yes, since December 11 |
| 12 coming-soon assessment pages | Published | No: waiting for clinician review |
| `/blog`, editorial team author page, stress guide | Published | Yes, since December 11 |
| Anxiety guide | Published | No: waiting for clinician review |
| `/editorial-policy`, `/data-protection` | Published | Yes, in sitemap |

The low-risk pages are indexable now. For the rest, indexing switches on page by page when a clinician's name and review date are added (`review` in `lib/content/assessment-pages.ts` and in each article file). That also adds the page to the sitemap.

## Request indexing (Search Console, ⚑ you are signed in)

Do now:
1. ~~Resubmit the sitemap~~ Done December 11 (24 URLs, read successfully).
2. URL Inspection → Request indexing for `/editorial-policy` and `/data-protection`.

Do after clinical review, for each reviewed page:
1. URL Inspection → Request indexing for the page.
2. Resubmit the sitemap.

Don't request indexing for `noindex` pages. Google will report them as "Excluded by noindex".

## Social drafts (⚑ you approve and post)

The check-in and stress guide posts can go out now. Hold the anxiety guide post until it is reviewed.

**LinkedIn: check-ins**
> Most of us don't notice stress until it shows up as a headache, a short temper or a 3 a.m. wake-up.
>
> We built free, 4-minute check-ins for stress, sleep, anger and daily well-being. No account, no email, just a private reflection and a few practical next steps. They're not a diagnosis, and they say so clearly.
>
> Try the Stress Check-In: https://www.souldiscovery.online/assessments/stress-check-in

**X / Threads: check-ins**
> Am I stressed, or is this just normal? 🤔
> A free 4-minute check-in, no sign-up: https://www.souldiscovery.online/assessments/stress-check-in
> (Not a diagnosis. If you're in crisis: 988 US/CA · 116 123 UK/IE · 112 EU)

**Instagram caption: sleep**
> Tired even after a full night? Sleep quality is about more than hours. Our free Sleep and Rest Check-In takes 4 minutes and needs no account. Link in bio. 🌙
> #sleephealth #mentalwellness #selfcare

**LinkedIn: stress guide**
> Stress doesn't always feel like stress. Our new guide covers the physical, emotional and behavioral signs, and the small, evidence-based changes that help.
> https://www.souldiscovery.online/blog/signs-of-stress

**LinkedIn: anxiety guide (after review)**
> Worry, stress and anxiety: we use the words interchangeably, but they're not the same. Knowing the difference helps you choose what helps, and when to get support.
> Reviewed by [clinician name, credentials].
> https://www.souldiscovery.online/blog/anxiety-vs-stress-vs-worry

Posting tips:
- Use the assessment page link, not `/assessments?learn=…`, so shares land on the indexable page.
- Keep crisis numbers in any post about anxiety, low mood or self-harm topics.
