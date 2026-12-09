# Keyword research (Week 2, Day 8)

Markets: US, Canada, UK. Researched December 9, 2026.

## Method and limits

- Source: Google Autocomplete for each seed term, run separately for `gl=us`, `gl=ca` and `gl=gb`. Autocomplete shows what people actually type, ordered roughly by popularity. It does **not** give search volumes.
- Real volumes need Google Keyword Planner (requires a Google Ads sign-in) or a paid tool. Search Console has no query data yet because the property is new. Re-check this map against Search Console once it has 4–6 weeks of data (Week 7 in the plan).
- Results were almost identical across the three countries, so one English page per topic is enough. No country variants are needed.

## What the data says

1. **"Stress test" is not ours.** In all three markets it is dominated by cardiology ("stress test heart"), PC/GPU benchmarking and, in Canada, mortgage stress tests. Target "stress quiz" and "am I stressed quiz/test" instead.
2. **"Free" is the most common modifier** for every topic ("anxiety test free", "anger test free", "sleep quiz free"). "No email" also appears ("anxiety quiz free no email"). Our assessments are free and can be taken without an account, which matches this intent. Only saving results needs an account.
3. **Question-style searches are strong:** "am I stressed", "do I have anxiety", "do I have insomnia". These suit an H1 or intro that answers the question honestly: a self-check can't diagnose, but it can help you notice patterns.
4. **"For adults" appears** for stress, anxiety and mental-health quizzes. Our live check-ins are for adults (18+), so say so.
5. **Competitors that show up in suggestions:** NHS, Psychology Today, IDRlabs, BuzzFeed. NHS and Psychology Today set the trust bar: named reviewers, sources and clear limits. That is why the pages stay `noindex` until a clinician signs off.

## Keyword map: first 5 assessment pages

| Page | Primary keyword | Secondary keywords | Notes |
|---|---|---|---|
| `/assessments/stress-check-in` | stress quiz | am I stressed quiz, am I stressed test, stress quiz free, stress quiz for adults | Avoid "stress test" (heart and PC intent). |
| `/assessments/sleep-rest-check-in` | sleep quality quiz | sleep quiz free, sleep quality test online, do I have insomnia quiz | Our check-in reflects on sleep quality. It must not claim to detect insomnia or sleep apnea; mention that and suggest seeing a doctor. |
| `/assessments/anger-management` | anger issues quiz | anger management test free, anger test online, anger management quiz | "Anger issues quiz" has the clearest self-check intent. |
| `/assessments/daily-wellbeing-reflection` | daily mood check in | mental health check in questions, daily emotion check in, mental wellbeing test free | Suits a quick daily habit; link to mood tracking. |
| `/assessments/anxiety-symptoms-screening` | anxiety test free | do I have anxiety quiz, anxiety quiz for adults, anxiety test online | Coming soon (pending licensing and clinical review). The page explains that and points to live check-ins. |

## Topic clusters for the blog (Week 3 onward)

| Cluster | Pillar article | Supporting searches seen |
|---|---|---|
| Stress | How to tell if you're stressed (and what helps) | am I stressed without knowing, am I stressed or anxious, am I stressed or depressed |
| Anxiety | Anxiety vs. stress vs. worry | do I have anxiety or ADHD, do I have anxiety or depression, do I have anxiety or OCD |
| Sleep | Sleep quality: what it is and how to improve it | sleep quality test at home, do I have insomnia or sleep apnea, ideal bedtime |
| Anger | Healthy ways to handle anger | anger management quiz, anger issues |
| Burnout | Burnout vs. stress | burnout test free, burnout test for students, burnout test NHS |
| Daily check-ins | Mental health check-in questions to ask yourself | mental health check in questions for adults, daily mood check in printable |

## Raw data

The raw Autocomplete output for all 17 seed terms and 3 markets is in `keyword-research-raw.txt` next to this file.
