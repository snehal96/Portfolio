<script setup lang="ts">
import { Layout, Cpu, ShieldCheck, ArrowRight } from 'lucide-vue-next'

const pillars = [
  {
    icon: Layout,
    title: 'AI Interfaces',
    subtitle: 'Generative & Stateful UX',
    description:
      'Designing interfaces for systems that reason, generate, act, and sometimes fail. Moving past static chat bubbles into streaming UX, state visibility, and human-in-the-loop workflows.',
    items: ['Generative UI & Component Intent', 'Streaming State & Progress UX', 'Human-in-the-Loop Interventions', 'Probabilistic Interface Design'],
    accent: 'from-sky-500/20 to-blue-600/20',
    border: 'group-hover:border-sky-500/40',
    text: 'text-sky-400'
  },
  {
    icon: Cpu,
    title: 'AI Systems',
    subtitle: 'Agents, Context & Tooling',
    description:
      'Building agentic workflows, Model Context Protocol (MCP) integrations, RAG retrieval pipelines, multimodal extraction, and structured state management for complex software problems.',
    items: ['Agent Orchestration & Tool Use', 'MCP Protocol Integration', 'Context & Memory Management', 'Multimodal Parsing Pipelines'],
    accent: 'from-indigo-500/20 to-purple-600/20',
    border: 'group-hover:border-indigo-500/40',
    text: 'text-indigo-400'
  },
  {
    icon: ShieldCheck,
    title: 'AI Reliability',
    subtitle: 'Evals, Tracing & Production',
    description:
      'Creating evaluation harnesses, LLM regression tests, agent tracing, failure diagnostics, and cost/latency benchmarks that make probabilistic software measurable and production-ready.',
    items: ['Eval Suite & Benchmark Harnesses', 'Agent Execution Tracing', 'LLM Behavioral Regression Testing', 'Failure Diagnostics & Guardrails'],
    accent: 'from-emerald-500/20 to-teal-600/20',
    border: 'group-hover:border-emerald-500/40',
    text: 'text-emerald-400'
  }
]
</script>

<template>
  <section class="relative border-t border-white/[0.08] bg-surface-0/60 py-20">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="mx-auto max-w-3xl text-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-300">
          Core Pillars
        </div>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          AI Product Engineering Stack
        </h2>
        <p class="mt-3 text-base text-slate-400 sm:text-lg">
          Bridging the gap between raw AI models and reliable, user-centered production software across three core disciplines.
        </p>
      </div>

      <div class="mt-14 grid gap-6 md:grid-cols-3">
        <div
          v-for="pillar in pillars"
          :key="pillar.title"
          class="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-surface-1/40 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-surface-1/80"
          :class="pillar.border"
        >
          <div>
            <div
              class="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br"
              :class="[pillar.accent, pillar.text]"
            >
              <component :is="pillar.icon" class="h-6 w-6" />
            </div>

            <h3 class="mt-5 text-xl font-bold text-white">{{ pillar.title }}</h3>
            <p class="text-xs font-medium text-slate-400">{{ pillar.subtitle }}</p>
            <p class="mt-3 text-sm leading-relaxed text-slate-300">{{ pillar.description }}</p>

            <ul class="mt-6 space-y-2 border-t border-white/[0.06] pt-4">
              <li
                v-for="item in pillar.items"
                :key="item"
                class="flex items-center gap-2 text-xs text-slate-400"
              >
                <div class="h-1.5 w-1.5 rounded-full bg-slate-500 group-hover:bg-sky-400 transition-colors" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
