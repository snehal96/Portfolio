// Companies / experience shown on the home page.
//
// TODO(snehal): replace every entry with your real companies, roles, and
// dates, and drop each logo into public/images/companies/ using the `logo`
// path below (SVG/PNG/WebP with transparency looks best). Until a logo file
// exists, the UI shows the company's initials in a branded tile.
export interface ExperienceEntry {
  id: string
  company: string
  role: string
  period: string
  blurb: string
  logo: string
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'company-1',
    company: 'Company One',
    role: 'Senior Product Engineer',
    period: '20XX — Now',
    blurb: 'Placeholder — what you owned and shipped here, one line.',
    logo: '/images/companies/company-1.webp',
  },
  {
    id: 'company-2',
    company: 'Company Two',
    role: 'Full-Stack Developer',
    period: '20XX — 20XX',
    blurb: 'Placeholder — the product area and the impact you had.',
    logo: '/images/companies/company-2.webp',
  },
  {
    id: 'company-3',
    company: 'Company Three',
    role: 'Frontend Engineer',
    period: '20XX — 20XX',
    blurb: 'Placeholder — the stack you drove and what improved.',
    logo: '/images/companies/company-3.webp',
  },
  {
    id: 'company-4',
    company: 'Independent',
    role: 'Product Engineer · Freelance',
    period: 'Ongoing',
    blurb: 'Six shipped products — AllerNote, Kathakar, AlgoReason, and more.',
    logo: '/images/companies/independent.webp',
  },
]
