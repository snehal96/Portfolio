<script setup lang="ts">
import { Layout, Cpu, Server, Cloud } from 'lucide-vue-next'

const categories = [
  {
    icon: Layout,
    title: 'Frontend Systems',
    tags: ['Vue 3', 'Nuxt 3', 'React', 'TypeScript', 'SSR & Web Vitals', 'Tailwind CSS']
  },
  {
    icon: Cpu,
    title: 'AI Engineering',
    tags: ['LLMs & RAG', 'Agentic Workflows', 'MCP Integration', 'Multimodal Vision', 'Evals & Benchmarks']
  },
  {
    icon: Server,
    title: 'Backend Systems',
    tags: ['Node.js', 'Python', 'PostgreSQL', 'Prisma ORM', 'REST & gRPC APIs']
  },
  {
    icon: Cloud,
    title: 'Infrastructure',
    tags: ['AWS', 'GCP', 'Docker', 'Vercel Serverless', 'CI/CD Pipelines', 'Observability']
  }
]
</script>

<template>
  <section id="stack" class="relative border-t border-white/[0.08] bg-surface-0/80 py-20">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="mx-auto max-w-3xl text-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-300">
          Core Capabilities
        </div>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Technology & Tooling
        </h2>
        <p class="mt-3 text-base text-slate-400">
          High-density tech stack focused on shipping reliable production systems across full-stack & AI layers.
        </p>
      </div>

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        <div
          v-for="cat in categories"
          :key="cat.title"
          class="rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-surface-1/80"
        >
          <div class="flex items-center gap-3">
            <div class="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-400">
              <component :is="cat.icon" class="h-5 w-5" />
            </div>
            <h3 class="text-base font-bold text-white">{{ cat.title }}</h3>
          </div>

          <div class="mt-5 flex flex-wrap gap-2">
            <span
              v-for="tag in cat.tags"
              :key="tag"
              class="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
