<script setup lang="ts">
import { Target, Layers, BarChart2, ShieldAlert, Monitor, UserCheck } from 'lucide-vue-next'

const principles = [
  {
    icon: Target,
    title: 'Products over demos',
    desc: 'AI features must solve real, messy user problems—not just showcase model capabilities under ideal conditions.'
  },
  {
    icon: Layers,
    title: 'Systems over prompts',
    desc: 'Reliable AI applications require orchestration, retrieval, validation schema guardrails, and deterministic fallbacks.'
  },
  {
    icon: BarChart2,
    title: 'Evals over vibes',
    desc: 'If AI behavior matters, define what "good" means quantitatively and measure it with continuous test suites.'
  },
  {
    icon: ShieldAlert,
    title: 'Production over prototypes',
    desc: 'A demo proves possibility. Production reveals the actual engineering problems: latency, edge cases, cost, and failure modes.'
  },
  {
    icon: Monitor,
    title: 'Frontend is part of the AI system',
    desc: 'The interface determines how users understand, inspect, correct, trust, and collaborate with probabilistic software.'
  },
  {
    icon: UserCheck,
    title: 'Ownership over specialization',
    desc: 'Forward Deployed Engineering means owning the entire path from problem discovery and system design to production code.'
  }
]
</script>

<template>
  <section class="relative border-t border-white/[0.08] bg-surface-0/80 py-20">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="mx-auto max-w-3xl text-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-300">
          Philosophy
        </div>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          How I Think About Software
        </h2>
        <p class="mt-3 text-base text-slate-400 sm:text-lg">
          Six foundational engineering principles guiding my work across full-stack architecture, AI engineering, and product design.
        </p>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="p in principles"
          :key="p.title"
          class="rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-surface-1/70"
        >
          <div class="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-500/20 bg-sky-500/10 text-sky-400">
            <component :is="p.icon" class="h-5 w-5" />
          </div>
          <h3 class="mt-4 text-lg font-bold text-white">{{ p.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-300">{{ p.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
