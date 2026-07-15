// Chapter content for the pinned scroll journey. `range` values are fractions
// (0–1) of the pinned timeline, NOT frame indices — swapping in a sequence
// with a different frame count never requires touching this file.
export interface JourneyChapter {
  id: string
  side: 'left' | 'right'
  kicker: string
  title: string
  body: string
  chips: string[]
  range: { in: number; out: number }
  link?: { to: string; label: string }
}

export const journeyChapters: JourneyChapter[] = [
  {
    id: 'craft',
    side: 'left',
    kicker: 'Frontend Engineering',
    title: 'Interfaces engineered to production polish',
    body: 'Expert-level Vue, Nuxt, React, and TypeScript with Tailwind-native design systems. This page — a preloaded canvas sequence scrubbed by GSAP — is the level of detail I bring to every surface I ship.',
    chips: ['Vue 3 · Nuxt · React · TS', 'SSR & Web Vitals', '6 live products'],
    range: { in: 0.06, out: 0.22 },
  },
  {
    id: 'ai',
    side: 'right',
    kicker: 'AI Engineering',
    title: 'LLM pipelines people actually trust',
    body: 'AI features with guardrails, not demos: AllerNote turns a cosmetic label photo into a personal safety verdict in ~3 seconds. ReelStack parses short video into recipes, lists, and maps. NapStories generates calm, personalized bedtime stories.',
    chips: ['10k+ scans · 99.9% accuracy', '100k+ videos parsed', '250k+ stories told'],
    range: { in: 0.26, out: 0.42 },
  },
  {
    id: 'products',
    side: 'left',
    kicker: 'Products & Platforms',
    title: 'From first commit to paying users',
    body: 'Kathakar turns purchases into brand stories for 12+ partners. Sew Master runs day-to-day operations for 25+ tailoring shops. AlgoReason trains 2k+ engineers in system design. Owned end to end — Node, PostgreSQL, Supabase, Vercel, AWS.',
    chips: ['50k+ stories · 12+ brands', '25+ shops onboarded', '2k+ learners'],
    range: { in: 0.46, out: 0.62 },
  },
  {
    id: 'career',
    side: 'right',
    kicker: 'The Road Here',
    title: '7+ years, from banking workflows to 5M requests a day',
    body: 'Started building no-code banking platforms at Volante, moved through SaaS dashboards at BeautifulCode, then led revenue-critical commerce surfaces at Blibli.com — now Lead Software Engineer at Tiket, mentoring teams and shipping with AI-assisted tooling.',
    chips: ['Lead Engineer · 5-person team', '~5M requests/day · 99.9% uptime', 'Vue 2→3 across 10+ MFEs'],
    range: { in: 0.66, out: 0.78 },
  },
  {
    id: 'next',
    side: 'left',
    kicker: 'How I Work',
    title: 'Small-team speed, production standards',
    body: 'Product-minded and full-ownership: I scope, design, build, and deploy — shipping weekly without cutting corners. The next thing I ship could be yours.',
    chips: ['Design → deploy ownership', 'Remote-first · IST'],
    range: { in: 0.82, out: 0.93 },
    link: { to: '/projects', label: 'Browse the work' },
  },
]
