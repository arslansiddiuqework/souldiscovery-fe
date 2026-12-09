/**
 * Editorial content for public assessment landing pages.
 *
 * Facts about each assessment (question count, time, status, licence) come
 * from the backend catalog at request time. This file holds the page copy,
 * FAQs and sources.
 *
 * YMYL rule: a page is only indexable once `review` names a real clinician
 * who has reviewed it. Until then it renders with `noindex` and stays out of
 * the sitemap.
 */

export type AssessmentSource = {
  title: string;
  publisher: string;
  url: string;
};

export type AssessmentReview = {
  reviewerName: string;
  credentials: string;
  /** ISO date, e.g. "2026-12-20" */
  reviewedOn: string;
};

export type AssessmentPageContent = {
  slug: string;
  /** <title> (brand is appended by the root layout) */
  seoTitle: string;
  metaDescription: string;
  /** Small keyword line above the H1 */
  eyebrow: string;
  h1: string;
  intro: string[];
  whoItsFor: string[];
  limits: string[];
  faqs: { question: string; answer: string }[];
  sources: AssessmentSource[];
  review: AssessmentReview | null;
  /** ISO date the copy was last changed */
  lastUpdated: string;
};

const NOT_A_DIAGNOSIS =
  "No. It is a self-reflection tool, not a medical or psychological test, and it can't diagnose any condition. If you're worried about how you've been feeling, talk to a doctor or a licensed mental health professional.";

export const ASSESSMENT_PAGES: Record<string, AssessmentPageContent> = {
  "stress-check-in": {
    slug: "stress-check-in",
    seoTitle: "Free Stress Quiz for Adults: Am I Stressed?",
    metaDescription:
      "A free 4-minute stress quiz for adults. Reflect on pressure, tension and recovery over the past week and get gentle next steps. Not a diagnosis.",
    eyebrow: "Free stress quiz for adults",
    h1: "Am I stressed? Take the Stress Check-In",
    intro: [
      "Stress is your body and mind responding to pressure. A little can help you focus, but when it builds up without a break it can affect sleep, patience, energy and how you get through the day.",
      "This check-in asks five short questions about the past seven days: how much pressure you've felt, how easily you recover, how stress shows up in your interactions, and which coping habits you're already using. At the end you get a plain-language reflection and ideas for small next steps.",
    ],
    whoItsFor: [
      "Adults (18+) who want a quick, private way to notice how stress has been affecting them.",
      "Anyone who wants to track stress over time. If you sign in, you can save results to your history.",
    ],
    limits: [
      "It is not a clinical stress assessment and can't diagnose anxiety, burnout or any other condition.",
      "It looks at the past seven days only. A single result is a snapshot, not a verdict.",
      "If stress is affecting your health, work or relationships, consider speaking with a doctor or therapist.",
    ],
    faqs: [
      {
        question: "Is this stress quiz free?",
        answer:
          "Yes. It's free and you don't need an account to take it. You only need to sign in if you want to save your results.",
      },
      {
        question: "Can this quiz tell me if I have an anxiety disorder or burnout?",
        answer: NOT_A_DIAGNOSIS,
      },
      {
        question: "How long does it take?",
        answer: "About 4 minutes. There are 5 questions, and you can skip any of them.",
      },
      {
        question: "What happens to my answers?",
        answer:
          "Your answers are only saved to your account if you're signed in and choose to save them. We don't put your answers in URLs or analytics.",
      },
    ],
    sources: [
      {
        title: "I'm So Stressed Out! Fact Sheet",
        publisher: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov/health/publications/so-stressed-out-fact-sheet",
      },
      {
        title: "Stress",
        publisher: "World Health Organization",
        url: "https://www.who.int/news-room/questions-and-answers/item/stress",
      },
      {
        title: "Stress",
        publisher: "NHS",
        url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/stress/",
      },
    ],
    review: null,
    lastUpdated: "2026-12-09",
  },

  "sleep-rest-check-in": {
    slug: "sleep-rest-check-in",
    seoTitle: "Free Sleep Quality Quiz: How Rested Are You?",
    metaDescription:
      "A free 4-minute sleep quality quiz. Reflect on restfulness, falling asleep, daytime energy and night-time worry, with gentle next steps. Not a diagnosis.",
    eyebrow: "Free sleep quality quiz",
    h1: "How well are you resting? Take the Sleep and Rest Check-In",
    intro: [
      "How rested you feel affects mood, focus and patience. Short stretches of poor sleep are common, and noticing patterns is often the first step toward better rest.",
      "This check-in asks five short questions about the past seven days: whether you wake up feeling rested, how easily you fall asleep, how your energy holds up during the day, whether you have a wind-down routine, and whether racing thoughts keep you awake. You get a plain-language reflection and ideas for small changes to try.",
    ],
    whoItsFor: [
      "Adults (18+) who want to reflect on their recent sleep and rest.",
      "Anyone looking for a gentle starting point before trying sleep-support activities.",
    ],
    limits: [
      "It does not diagnose insomnia, sleep apnea or any other sleep disorder.",
      "Loud snoring, gasping or pauses in breathing during sleep, or feeling very sleepy during the day, are worth raising with a doctor.",
      "If poor sleep has lasted for weeks or is affecting your daily life, talk to a doctor.",
    ],
    faqs: [
      {
        question: "Is this sleep quiz free?",
        answer:
          "Yes. It's free and you don't need an account to take it. You only need to sign in if you want to save your results.",
      },
      {
        question: "Can this tell me if I have insomnia?",
        answer: NOT_A_DIAGNOSIS,
      },
      {
        question: "How long does it take?",
        answer: "About 4 minutes. There are 5 questions, and you can skip any of them.",
      },
      {
        question: "What happens after I finish?",
        answer:
          "You get a short reflection on your answers and can explore free sleep-support activities in your Wellness Plan.",
      },
    ],
    sources: [
      {
        title: "Insomnia",
        publisher: "NHS",
        url: "https://www.nhs.uk/conditions/insomnia/",
      },
      {
        title: "Sleep Deprivation and Deficiency",
        publisher: "National Heart, Lung, and Blood Institute (NIH)",
        url: "https://www.nhlbi.nih.gov/health/sleep-deprivation",
      },
    ],
    review: null,
    lastUpdated: "2026-12-09",
  },

  "anger-management": {
    slug: "anger-management",
    seoTitle: "Free Anger Issues Quiz: Anger Management Reflection",
    metaDescription:
      "A free 6-minute anger reflection for adults. Explore triggers, warning signs, reactions and recovery over the past two weeks. Not a diagnosis.",
    eyebrow: "Free anger issues quiz",
    h1: "Understand your anger with the Anger Management Reflection",
    intro: [
      "Anger is a normal emotion. It becomes a problem when it feels hard to control, shows up very often, or leads to things you later regret.",
      "This reflection asks eight short questions about the past two weeks: how often and how strongly anger shows up, what triggers it, the physical warning signs, whether you react on impulse or pause first, and how you recover and communicate afterwards. You get a plain-language summary and can preview free anger-management activities.",
    ],
    whoItsFor: [
      "Adults (18+) who want to understand their anger patterns and find healthier responses.",
      "Anyone who has noticed frustration affecting their relationships, work or wellbeing.",
    ],
    limits: [
      "It is not a clinical anger assessment and does not diagnose any condition.",
      "It is not a substitute for therapy or anger-management support from a professional.",
      "If you fear you may harm yourself or someone else, get urgent help now. Soul Discovery is not an emergency service.",
    ],
    faqs: [
      {
        question: "Is this anger quiz free?",
        answer:
          "Yes. It's free and you don't need an account to take it. You only need to sign in if you want to save your results.",
      },
      {
        question: "Can this tell me if I have anger issues or a disorder?",
        answer: NOT_A_DIAGNOSIS,
      },
      {
        question: "How long does it take?",
        answer: "About 6 minutes. There are 8 questions, and you can skip any of them.",
      },
      {
        question: "What should I do if my anger feels out of control?",
        answer:
          "Talking to a doctor or a licensed therapist is a good next step. If you think you might hurt yourself or someone else, contact local emergency services straight away.",
      },
    ],
    sources: [
      {
        title: "Control anger before it controls you",
        publisher: "American Psychological Association",
        url: "https://www.apa.org/topics/anger/control",
      },
      {
        title: "Get help with anger",
        publisher: "NHS",
        url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/feelings-and-symptoms/anger/",
      },
    ],
    review: null,
    lastUpdated: "2026-12-09",
  },

  "daily-wellbeing-reflection": {
    slug: "daily-wellbeing-reflection",
    seoTitle: "Daily Mood Check-In: Free Mental Wellbeing Reflection",
    metaDescription:
      "A free 5-minute mental health check-in. Reflect on mood, stress, rest, focus and connection over the past week and find gentle next steps. Not a diagnosis.",
    eyebrow: "Free daily mood check-in",
    h1: "Check in with yourself: Daily Well-being Reflection",
    intro: [
      "A regular check-in can help you notice how you've really been, before small changes in mood, energy or stress build up.",
      "This reflection asks eight short questions about the past seven days across five areas: emotional balance, stress, rest and energy, focus, and connection with others and yourself. There are no right or wrong answers. At the end you get a summary of the areas where a little support might help.",
    ],
    whoItsFor: [
      "Adults (18+) who want a short, regular mental health check-in.",
      "Anyone not sure where to start. It can point you to the areas worth looking at first.",
    ],
    limits: [
      "It is an original wellness reflection, has not been clinically validated, and does not diagnose any condition.",
      "It is not a substitute for advice from a doctor or mental health professional.",
    ],
    faqs: [
      {
        question: "Is this check-in free?",
        answer:
          "Yes. It's free and you don't need an account to take it. You only need to sign in if you want to save your results.",
      },
      {
        question: "Is this a mental health test?",
        answer: NOT_A_DIAGNOSIS,
      },
      {
        question: "How often should I do it?",
        answer:
          "As often as is useful to you. Some people check in weekly; signing in lets you save results and look back at how things change.",
      },
      {
        question: "How long does it take?",
        answer: "About 5 minutes. There are 8 questions, and you can skip any of them.",
      },
    ],
    sources: [
      {
        title: "Mental health: strengthening our response",
        publisher: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response",
      },
      {
        title: "5 steps to mental wellbeing",
        publisher: "NHS",
        url: "https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/five-steps-to-mental-wellbeing/",
      },
    ],
    review: null,
    lastUpdated: "2026-12-09",
  },

  "anxiety-symptoms-screening": {
    slug: "anxiety-symptoms-screening",
    seoTitle: "Anxiety Self-Check for Adults (Coming Soon)",
    metaDescription:
      "Soul Discovery's anxiety self-check is coming soon, pending licensing and clinical review. Learn what it will cover and try our free check-ins today.",
    eyebrow: "Anxiety self-check for adults",
    h1: "Anxiety Symptoms Screening (coming soon)",
    intro: [
      "Feeling worried or nervous from time to time is part of life. When worry is hard to control, lasts for weeks, or gets in the way of daily life, it may be worth talking to a professional.",
      "We're preparing an anxiety self-check that looks at worry, nervousness, tension and difficulty managing anxious thoughts. It isn't available yet: we're still confirming the instrument version, scoring, licensing and attribution, and it will be clinically reviewed before launch.",
    ],
    whoItsFor: [
      "Adults (18+) who want to reflect on worry and anxious feelings, once it launches.",
      "In the meantime, the free Stress Check-In and Daily Well-being Reflection are available now.",
    ],
    limits: [
      "When it launches, it will be a screening and reflection tool, not a diagnosis.",
      "Only a qualified professional can diagnose an anxiety disorder.",
    ],
    faqs: [
      {
        question: "When will the anxiety self-check be available?",
        answer:
          "Once licensing and clinical review are complete. We won't launch it before then. You can use our free stress and well-being check-ins now.",
      },
      {
        question: "Will it diagnose anxiety?",
        answer:
          "No. Like all our check-ins, it will be a self-reflection tool, not a diagnosis. If anxiety is affecting your life, talk to a doctor or licensed mental health professional.",
      },
    ],
    sources: [
      {
        title: "Anxiety Disorders",
        publisher: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov/health/topics/anxiety-disorders",
      },
      {
        title: "Generalised anxiety disorder in adults",
        publisher: "NHS",
        url: "https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder/overview/",
      },
    ],
    review: null,
    lastUpdated: "2026-12-09",
  },
};

/** Slugs whose page has been clinically reviewed and may be indexed. */
export function reviewedAssessmentSlugs(): string[] {
  return Object.values(ASSESSMENT_PAGES)
    .filter((p) => p.review)
    .map((p) => p.slug);
}
