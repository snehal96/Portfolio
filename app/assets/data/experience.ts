// Real career timeline (sourced from resume). Company logos: drop files at
// the `logo` paths under public/images/companies/ — until a file exists the
// UI shows the company's initials in a branded tile.
export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  location?: string
  highlights: string[]
  logo: string
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'tiket',
    company: 'Tiket International Network',
    role: 'Lead Software Engineer',
    period: 'Feb 2026 — Present',
    highlights: [
      'Built an AI agent to automate test generation, achieving 92%+ code coverage.',
      'Implemented SSR for discovery and re-architected the add-to-cart flow on Blibli.com discovery pages',
      'Accelerating delivery and review cycles with AI-assisted development (Cursor, Claude Code)',
    ],
    logo: '/images/companies/tiket.webp',
  },
  {
    id: 'blibli',
    company: 'Quinbay Technologies (Blibli.com - GDN Commerce)',
    role: 'Lead Software Engineer',
    period: 'Aug 2022 — Feb 2026',
    highlights: [
      'Architected search-driven merchant & brand pages handling ~5M UI requests/day at 99.9% uptime',
      'Led the Vue 2 → Vue 3 migration across 10+ micro-frontends, lifting developer velocity by 30%',
      'Cut LCP 3.1s → 2.7s via SSR optimization; built shared component libraries used by 5+ teams',
      'Led and mentored a 5-person team for 2+ years — reviews, standards, Vitest + Playwright coverage',
    ],
    logo: '/images/companies/blibli.webp',
  },
  {
    id: 'beautifulcode',
    company: 'BeautifulCode LLP',
    role: 'Frontend Engineer',
    period: 'Nov 2021 — Aug 2022',
    highlights: [
      'Built responsive UI components for internal SaaS tools and real-time dashboards, partnering closely with backend and product teams',
    ],
    logo: '/images/companies/beautifulcode.webp',
  },
  {
    id: 'volante',
    company: 'Volante India Pvt Ltd',
    role: 'Software Engineer',
    period: 'Jun 2019 — Nov 2021',
    highlights: [
      'Built a no-code workflow-automation platform (database visualization + flowchart builder) for an enterprise banking platform serving 20+ financial institutions',
      'Interactive graph UIs with JointJS/RappidJS cut banking workflow configuration time by 50%',
    ],
    logo: '/images/companies/volante.webp',
  },
]
