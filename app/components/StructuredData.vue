<script setup lang="ts">
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Snehal Maheshwari',
  jobTitle: 'Lead Software Engineer · AI Product Engineer',
  description: 'Lead Software Engineer specializing in frontend systems, AI product engineering, agentic workflows, and production reliability.',
  url: 'https://snehalmaheshwari.vercel.app',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressCountry: 'India'
  },
  sameAs: [
    'https://github.com/snehal96',
    'https://linkedin.com/in/snehal96'
  ],
  knowsAbout: [
    'AI Product Engineering',
    'Forward Deployed Engineering',
    'Frontend Systems',
    'Agentic Workflows',
    'Model Context Protocol',
    'LLM Evaluations',
    'Vue.js / Nuxt 3',
    'TypeScript'
  ]
}

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: personSchema
}

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify(profilePageSchema)
    }
  ]
})
</script>

<template>
  <div class="hidden" aria-hidden="true" />
</template>
