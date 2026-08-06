import projectsData from '~/assets/data/projects.json'

export type ProjectCategory = 'all' | 'ai' | 'b2b' | 'tools'

export type ProjectSegment = 'ai' | 'b2b' | 'tools'

export interface PortfolioProject {
  slug: string
  title: string
  tagline?: string
  description: string
  link: string
  users?: string
  timeToBuild?: string
  type: 'shipped' | 'prototype' | 'experiment'
  category?: ProjectSegment
  stack: string[]
  image?: string
  what?: string
  how?: string
  why?: string
  whoFor?: string
  challenge?: string
  solution?: string
  features?: string[]
  stats?: { label: string; value: string }[]
}

export const projectFilterTabs: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'ai', label: 'AI & consumer' },
  { id: 'b2b', label: 'B2B & brands' },
  { id: 'tools', label: 'Tools & platforms' },
]

export function useProjectFilters() {
  const projects = projectsData as PortfolioProject[]
  const activeCategory = ref<ProjectCategory>('all')

  const filteredProjects = computed(() => {
    if (activeCategory.value === 'all') return projects
    return projects.filter((p) => p.category === activeCategory.value)
  })

  return { projects, activeCategory, filteredProjects }
}
