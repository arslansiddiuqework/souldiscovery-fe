/**
 * Editorial content for public assessment landing pages.
 *
 * Facts about each assessment (question count, time, status, licence) come
 * from the backend catalog at request time. This file holds the page copy,
 * FAQs and sources.
 *
 * YMYL rule: a page is indexable once `review` names a real clinician who has
 * reviewed it, or if it is on the low-risk list (INDEXABLE_WITHOUT_REVIEW),
 * where it is labeled as not clinically reviewed. Everything else renders with
 * `noindex` and stays out of the sitemap.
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
  /** Listed but not yet available to take (licensing / clinical review pending) */
  comingSoon?: boolean;
  /** Short name for link lists, e.g. "Stress Check-In" */
  shortName?: string;
};

const NOT_A_DIAGNOSIS =
  "No. It is a self-reflection tool, not a medical or psychological test, and it can't diagnose any condition. If you're worried about how you've been feeling, talk to a doctor or a licensed mental health professional.";

export const ASSESSMENT_PAGES: Record<string, AssessmentPageContent> = {
  "stress-check-in": {
    slug: "stress-check-in",
    shortName: "Stress Check-In",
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
    shortName: "Sleep and Rest Check-In",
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
    shortName: "Anger Management Reflection",
    seoTitle: "Free Anger Issues Quiz for Adults",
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
    shortName: "Daily Well-being Reflection",
    seoTitle: "Daily Mood Check-In: Free Wellbeing Reflection",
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
    comingSoon: true,
    shortName: "Anxiety self-check",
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
  ...comingSoonPages(),
};

type ComingSoonInput = {
  slug: string;
  topic: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  whatItWillCover: string;
  whoItsFor: string;
  extraLimits?: string[];
  extraFaqs?: { question: string; answer: string }[];
  sources: AssessmentSource[];
};

/**
 * Pages for assessments that are listed but not yet available (licensing and
 * clinical review pending). They explain what's coming, point to the live
 * check-ins, and share the same shape so FAQPage data stays consistent.
 */
function comingSoon(input: ComingSoonInput): AssessmentPageContent {
  return {
    slug: input.slug,
    comingSoon: true,
    shortName: input.topic.charAt(0).toUpperCase() + input.topic.slice(1),
    seoTitle: input.seoTitle,
    metaDescription: input.metaDescription,
    eyebrow: input.eyebrow,
    h1: input.h1,
    intro: [
      input.intro,
      `${input.whatItWillCover} It isn't available yet: we're still confirming the instrument, scoring, licensing and attribution, and a licensed clinician will review it before launch.`,
    ],
    whoItsFor: [
      input.whoItsFor,
      "In the meantime, the free Daily Well-being Reflection and Stress Check-In are available now, with no account needed.",
    ],
    limits: [
      "When it launches, it will be a screening and reflection tool, not a diagnosis.",
      ...(input.extraLimits ?? []),
      "Only a qualified professional can assess and diagnose a mental health condition.",
    ],
    faqs: [
      {
        question: `When will the ${input.topic} be available?`,
        answer:
          "Once licensing and clinical review are complete. We won't launch it before then. Our free well-being, stress, sleep and anger check-ins are available now.",
      },
      {
        question: `Will the ${input.topic} give me a diagnosis?`,
        answer: NOT_A_DIAGNOSIS,
      },
      ...(input.extraFaqs ?? []),
    ],
    sources: input.sources,
    review: null,
    lastUpdated: "2026-12-09",
  };
}

function comingSoonPages(): Record<string, AssessmentPageContent> {
  const pages: ComingSoonInput[] = [
    {
      slug: "depression-symptoms-screening",
      topic: "depression self-check",
      seoTitle: "Depression Self-Check for Adults (Coming Soon)",
      metaDescription:
        "Soul Discovery's depression self-check is coming soon, pending licensing and clinical review. Learn what it will cover and where to get support now.",
      eyebrow: "Depression self-check for adults",
      h1: "Depression Symptoms Screening (coming soon)",
      intro:
        "Everyone has low days. When low mood, loss of interest, tiredness or changes in sleep and appetite last for two weeks or more, it may be depression, and it's worth talking to a doctor.",
      whatItWillCover:
        "We're preparing a self-check that looks at recent changes in mood, interest, energy, sleep and everyday functioning.",
      whoItsFor: "Adults (18+) who want to reflect on low mood and how it's affecting daily life, once it launches.",
      extraFaqs: [
        {
          question: "What should I do if I think I'm depressed?",
          answer:
            "Talk to a doctor or a licensed mental health professional. Depression is common and treatable. If you are thinking about harming yourself, contact a crisis line now: 988 in the US and Canada, Samaritans on 116 123 in the UK and Ireland, or 112 in the EU.",
        },
      ],
      sources: [
        { title: "Depression", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/depression" },
        { title: "Depression in adults", publisher: "NHS", url: "https://www.nhs.uk/mental-health/conditions/depression-in-adults/overview/" },
      ],
    },
    {
      slug: "social-anxiety-screening",
      topic: "social anxiety self-check",
      seoTitle: "Social Anxiety Self-Check (Coming Soon)",
      metaDescription:
        "A social anxiety self-check from Soul Discovery is coming soon, pending licensing and clinical review. See what it will cover and what's available now.",
      eyebrow: "Social anxiety self-check",
      h1: "Social Anxiety Screening (coming soon)",
      intro:
        "Feeling nervous before a presentation or a party is common. Social anxiety is more than shyness: it's a strong, lasting fear of being judged that can lead people to avoid everyday situations.",
      whatItWillCover:
        "We're preparing a self-check that explores discomfort, worry and avoidance in social situations.",
      whoItsFor: "Adults (18+) who notice that social situations cause them a lot of worry, once it launches.",
      extraFaqs: [
        {
          question: "Is social anxiety the same as being shy?",
          answer:
            "No. Shyness is a personality trait. Social anxiety disorder involves intense, persistent fear that affects work, school or relationships. A professional can help tell the difference, and effective treatments exist.",
        },
      ],
      sources: [
        { title: "Social Anxiety Disorder: More Than Just Shyness", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/publications/social-anxiety-disorder-more-than-just-shyness" },
        { title: "Social anxiety (social phobia)", publisher: "NHS", url: "https://www.nhs.uk/mental-health/conditions/social-anxiety/" },
      ],
    },
    {
      slug: "mood-patterns-education",
      topic: "mood patterns guide",
      seoTitle: "Mood Patterns Guide (Coming Soon)",
      metaDescription:
        "A free educational guide to mood changes, sleep, energy and daily patterns is coming soon from Soul Discovery. It won't diagnose bipolar disorder.",
      eyebrow: "Mood patterns guide",
      h1: "Mood Patterns Education (coming soon)",
      intro:
        "Mood naturally shifts with sleep, stress and life events. Some people notice bigger swings: periods of very high energy or little need for sleep, followed by low periods. Those patterns are worth discussing with a professional.",
      whatItWillCover:
        "We're preparing an educational experience about mood changes, sleep, energy and daily patterns. It is education only and will not screen for or diagnose bipolar disorder.",
      whoItsFor: "Adults (18+) who want to understand their own mood patterns better, once it launches.",
      extraLimits: ["It will not screen for or diagnose bipolar disorder or any other condition."],
      sources: [
        { title: "Bipolar Disorder", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/bipolar-disorder" },
        { title: "Bipolar disorder", publisher: "NHS", url: "https://www.nhs.uk/mental-health/conditions/bipolar-disorder/overview/" },
      ],
    },
    {
      slug: "attention-focus-screening",
      topic: "attention and focus self-check",
      seoTitle: "Attention and Focus Self-Check (Coming Soon)",
      metaDescription:
        "An attention and focus self-check from Soul Discovery is coming soon, pending licensing and clinical review. It is not an ADHD test.",
      eyebrow: "Attention and focus self-check",
      h1: "Attention and Focus Screening (coming soon)",
      intro:
        "Most people lose focus when they're tired, stressed or overloaded. For some adults, trouble with attention, organization and restlessness has been there since childhood and affects work and relationships. Only a qualified clinician can assess ADHD.",
      whatItWillCover:
        "We're preparing a self-check that explores attention, organization, finishing tasks and restlessness.",
      whoItsFor: "Adults (18+) who want to reflect on focus and organization in daily life, once it launches.",
      extraLimits: ["It will not be an ADHD test and can't tell you whether you have ADHD."],
      sources: [
        { title: "Attention-Deficit/Hyperactivity Disorder (ADHD)", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd" },
        { title: "Attention deficit hyperactivity disorder (ADHD)", publisher: "NHS", url: "https://www.nhs.uk/conditions/attention-deficit-hyperactivity-disorder-adhd/" },
      ],
    },
    {
      slug: "ocd-symptoms-screening",
      topic: "OCD self-check",
      seoTitle: "OCD Self-Check for Adults (Coming Soon)",
      metaDescription:
        "An OCD self-check from Soul Discovery is coming soon, pending licensing and clinical review. Learn what it will cover and where to find support.",
      eyebrow: "OCD self-check for adults",
      h1: "OCD Symptoms Screening (coming soon)",
      intro:
        "Obsessive-compulsive disorder (OCD) involves unwanted, repeated thoughts and urges, and behaviors people feel driven to repeat to ease the distress. Liking things tidy isn't OCD; OCD takes up time and gets in the way of daily life.",
      whatItWillCover:
        "We're preparing a self-check that explores repetitive thoughts and behaviors and how much they interfere with daily life.",
      whoItsFor: "Adults (18+) who notice repetitive thoughts or routines that are hard to stop, once it launches.",
      sources: [
        { title: "Obsessive-Compulsive Disorder", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/obsessive-compulsive-disorder-ocd" },
        { title: "Obsessive compulsive disorder (OCD)", publisher: "NHS", url: "https://www.nhs.uk/mental-health/conditions/obsessive-compulsive-disorder-ocd/overview/" },
      ],
    },
    {
      slug: "eating-body-image-check-in",
      topic: "eating and body image check-in",
      seoTitle: "Eating and Body Image Check-In (Coming Soon)",
      metaDescription:
        "A gentle check-in on your relationship with food and body image is coming soon from Soul Discovery, after clinical review. Support options are listed here.",
      eyebrow: "Eating and body image check-in",
      h1: "Eating and Body Image Check-In (coming soon)",
      intro:
        "How we feel about food and our bodies can affect mood, confidence and health. If thoughts about eating, weight or shape are taking up a lot of your day or causing distress, support is available and recovery is possible.",
      whatItWillCover:
        "We're preparing a carefully worded check-in on your relationship with food, body image and related distress. It will never give diet advice.",
      whoItsFor: "Adults (18+) who want to reflect on their relationship with food and body image, once it launches.",
      extraLimits: ["It will never give diet, weight or calorie advice."],
      extraFaqs: [
        {
          question: "Where can I get support now?",
          answer:
            "Talk to a doctor. In the UK and Ireland, Beat offers eating disorder support; in the US, ANAD runs a free helpline. If you are in crisis, call 988 (US and Canada), 116 123 (UK and Ireland) or 112 (EU).",
        },
      ],
      sources: [
        { title: "Eating Disorders", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/eating-disorders" },
        { title: "Eating disorders", publisher: "NHS", url: "https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/eating-disorders/overview/" },
        { title: "Beat Eating Disorders", publisher: "Beat (UK charity)", url: "https://www.beateatingdisorders.org.uk/" },
        { title: "ANAD", publisher: "National Association of Anorexia Nervosa and Associated Disorders (US)", url: "https://www.anad.org/" },
      ],
    },
    {
      slug: "substance-use-screening",
      topic: "substance use self-check",
      seoTitle: "Alcohol and Drug Use Self-Check (Coming Soon)",
      metaDescription:
        "A private alcohol and substance use self-check from Soul Discovery is coming soon, pending licensing and clinical review. Find support options now.",
      eyebrow: "Alcohol and substance use self-check",
      h1: "Substance Use Screening (coming soon)",
      intro:
        "Alcohol and drugs can creep into how we cope with stress, sleep or social life. Noticing patterns early, such as needing more, finding it hard to cut down or seeing effects on health, work or relationships, makes change easier.",
      whatItWillCover:
        "We're preparing a private self-check that explores whether alcohol or other substance use may be affecting your health or daily life.",
      whoItsFor: "Adults (18+) who want to take an honest, private look at their drinking or substance use, once it launches.",
      extraFaqs: [
        {
          question: "Where can I get confidential help now?",
          answer:
            "In the US, SAMHSA's National Helpline (1-800-662-4357) is free, confidential and open 24/7. In the UK, the NHS lists local addiction support services. You can also talk to your doctor.",
        },
      ],
      sources: [
        { title: "Addiction Science", publisher: "National Institute on Drug Abuse (NIDA)", url: "https://nida.nih.gov/research-topics/addiction-science" },
        { title: "Addiction: get help", publisher: "NHS", url: "https://www.nhs.uk/live-well/addiction-support/" },
      ],
    },
    {
      slug: "ptsd-symptoms-screening",
      topic: "PTSD self-check",
      seoTitle: "PTSD Self-Check for Adults (Coming Soon)",
      metaDescription:
        "A sensitive, optional PTSD self-check from Soul Discovery is coming soon, pending licensing and clinical review. Learn more and find support now.",
      eyebrow: "PTSD self-check for adults",
      h1: "PTSD Symptoms Screening (coming soon)",
      intro:
        "After a frightening or distressing event, it's common to feel shaken for a while. When memories, nightmares, feeling on edge or avoiding reminders continue for more than a month, it may be post-traumatic stress disorder (PTSD), which is treatable.",
      whatItWillCover:
        "We're preparing a sensitive, optional self-check for people experiencing distress after traumatic events. You'll be able to stop at any time.",
      whoItsFor: "Adults (18+) who are still affected by a distressing experience, once it launches.",
      extraFaqs: [
        {
          question: "Where can I learn more about PTSD now?",
          answer:
            "The US Department of Veterans Affairs' National Center for PTSD has information for everyone, not just veterans. The NHS and NIMH also explain symptoms and treatments. A doctor can refer you to trauma-focused therapy.",
        },
      ],
      sources: [
        { title: "Post-Traumatic Stress Disorder", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/post-traumatic-stress-disorder-ptsd" },
        { title: "Post-traumatic stress disorder (PTSD)", publisher: "NHS", url: "https://www.nhs.uk/mental-health/conditions/post-traumatic-stress-disorder-ptsd/overview/" },
        { title: "National Center for PTSD", publisher: "US Department of Veterans Affairs", url: "https://www.ptsd.va.gov/" },
      ],
    },
    {
      slug: "postpartum-emotional-wellbeing",
      topic: "postpartum well-being check-in",
      seoTitle: "Postpartum Well-being Check-In (Coming Soon)",
      metaDescription:
        "A check-in on emotional well-being during pregnancy and after birth is coming soon from Soul Discovery, after clinical review. Support options are listed here.",
      eyebrow: "Pregnancy and postpartum well-being",
      h1: "Postpartum Emotional Well-being (coming soon)",
      intro:
        "Pregnancy and the months after birth bring big changes. Feeling teary or overwhelmed in the first couple of weeks (the \"baby blues\") is common. Low mood, anxiety or feeling unable to cope that lasts longer can be perinatal depression or anxiety, and help works.",
      whatItWillCover:
        "We're preparing a check-in that supports reflection on emotional well-being during pregnancy and after childbirth.",
      whoItsFor: "Pregnant and postpartum adults, and partners who want to understand what to look out for, once it launches.",
      extraFaqs: [
        {
          question: "Where can I get support now?",
          answer:
            "Talk to your doctor, midwife or health visitor. In the US, the National Maternal Mental Health Hotline (1-833-852-6262) is free and open 24/7, and Postpartum Support International offers help worldwide. In a crisis, call 988 (US and Canada), 116 123 (UK and Ireland) or 112 (EU).",
        },
      ],
      sources: [
        { title: "Perinatal Depression", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/publications/perinatal-depression" },
        { title: "Postnatal depression", publisher: "NHS", url: "https://www.nhs.uk/mental-health/conditions/post-natal-depression/overview/" },
        { title: "Postpartum Support International", publisher: "Postpartum Support International", url: "https://postpartum.net/" },
      ],
    },
    {
      slug: "youth-wellbeing",
      topic: "youth well-being check-in",
      seoTitle: "Youth Well-being Check-In (Coming Soon)",
      metaDescription:
        "A youth well-being check-in is planned at Soul Discovery. It will require guardian consent and clinical review before launch. Resources for families are here.",
      eyebrow: "Youth well-being",
      h1: "Youth Well-being (coming soon)",
      intro:
        "Young people's mental health matters just as much as adults'. Changes in mood, sleep, friendships or schoolwork can be signs that a young person needs support from a trusted adult.",
      whatItWillCover:
        "We're planning an age-appropriate well-being experience for young people. It will require guardian consent and follow child-safety and privacy rules.",
      whoItsFor: "Parents, guardians and educators looking for trusted resources now. Soul Discovery accounts are currently for adults (18+).",
      extraLimits: ["Soul Discovery is currently for adults (18+). This experience will require guardian consent."],
      extraFaqs: [
        {
          question: "Where can families find support now?",
          answer:
            "Start with your child's doctor or school counselor. NIMH and the NHS have guides on children's and young people's mental health. In a crisis, call 988 (US and Canada), 116 123 (UK and Ireland) or 112 (EU).",
        },
      ],
      sources: [
        { title: "Child and Adolescent Mental Health", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/child-and-adolescent-mental-health" },
        { title: "Children and young people's mental health", publisher: "NHS", url: "https://www.nhs.uk/mental-health/children-and-young-adults/" },
      ],
    },
    {
      slug: "general-mental-wellbeing-check-in",
      topic: "general mental well-being check-in",
      seoTitle: "Mental Well-being Check-In (Coming Soon)",
      metaDescription:
        "A short, non-diagnostic mental well-being check-in. Until it launches, try Soul Discovery's free Daily Well-being Reflection, available now.",
      eyebrow: "Mental well-being check-in",
      h1: "General Mental Well-being Check-In (coming soon)",
      intro:
        "Mental well-being is about more than the absence of illness: it's how you feel, cope, connect and get through the day. Checking in regularly helps you notice changes early.",
      whatItWillCover:
        "We're preparing a short, non-diagnostic reflection on mood, stress, sleep, energy, connection and everyday functioning. Until then, the Daily Well-being Reflection covers similar ground.",
      whoItsFor: "Adults (18+) who want a regular, private check-in on how they're doing.",
      sources: [
        { title: "Mental health: strengthening our response", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response" },
        { title: "Caring for Your Mental Health", publisher: "National Institute of Mental Health (NIMH)", url: "https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health" },
        { title: "Every Mind Matters", publisher: "NHS", url: "https://www.nhs.uk/every-mind-matters/" },
      ],
    },
  ];
  return Object.fromEntries(pages.map((p) => [p.slug, comingSoon(p)]));
}

/** Everyday, non-diagnostic check-ins that may be indexed before clinical review. */
const INDEXABLE_WITHOUT_REVIEW = new Set([
  "stress-check-in",
  "sleep-rest-check-in",
  "anger-management",
  "daily-wellbeing-reflection",
]);

/** Whether search engines may index this page. */
export function isAssessmentIndexable(page: Pick<AssessmentPageContent, "slug" | "review">): boolean {
  return Boolean(page.review) || INDEXABLE_WITHOUT_REVIEW.has(page.slug);
}

/** Slugs of the assessment pages listed in the sitemap. */
export function indexableAssessmentSlugs(): string[] {
  return Object.values(ASSESSMENT_PAGES)
    .filter(isAssessmentIndexable)
    .map((p) => p.slug);
}
