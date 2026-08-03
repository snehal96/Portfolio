// Chapter content for the scroll journey. `range` values are fractions
// (0–1) of the scroll timeline.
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
    body: 'Expert-level Vue, Nuxt, React, and TypeScript with Tailwind-native design systems. High performance, responsive layout, and meticulous attention to detail across every surface.',
    chips: ['Vue 3 · Nuxt · React · TS', 'SSR & Web Vitals', 'Responsive UI'],
    range: { in: 0.06, out: 0.22 },
  },
  {
    id: 'ai',
    side: 'right',
    kicker: 'AI Engineering',
    title: 'LLM pipelines people actually trust',
    body: 'AI features with guardrails, not demos: AllerNote turns a cosmetic label photo into a personal safety verdict. ReelStack parses short video into recipes, lists, and maps. NapStories generates calm, personalized bedtime stories.',
    chips: ['Allergen Safety Scanner', 'Video Structure Parser', 'AI Storytelling'],
    range: { in: 0.26, out: 0.42 },
  },
  {
    id: 'products',
    side: 'left',
    kicker: 'Products & Platforms',
    title: 'From idea to production-ready software',
    body: 'Kathakar turns purchases into brand stories. Sew Master runs day-to-day operations for tailoring shops. AlgoReason provides interactive system design practice. Full-stack ownership with Node, PostgreSQL, Supabase, Vercel, and AWS.',
    chips: ['Brand Storytelling', 'Shop Workspace', 'System Design Practice'],
    range: { in: 0.46, out: 0.62 },
  },
  {
    id: 'career',
    side: 'right',
    kicker: 'The Road Here',
    title: '7+ years, from banking workflows to high-scale commerce',
    body: 'Started building no-code banking platforms at Volante, moved through SaaS dashboards at BeautifulCode, then led revenue-critical commerce surfaces at Blibli.com — now Lead Software Engineer at Tiket, mentoring teams and shipping with AI-assisted tooling.',
    chips: ['Lead Engineer', 'High-scale Commerce', 'Vue 2→3 Architecture'],
    range: { in: 0.66, out: 0.78 },
  },
  {
    id: 'next',
    side: 'left',
    kicker: 'How I Work',
    title: 'Small-team speed, production standards',
    body: 'Product-minded and full-ownership: I scope, design, build, and deploy — shipping weekly without cutting corners. The next thing I ship could be yours.',
    chips: ['Design → Deploy Ownership', 'Remote-first · IST'],
    range: { in: 0.82, out: 0.93 },
    link: { to: '/projects', label: 'Browse the work' },
  },
]
