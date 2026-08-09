<script setup lang="ts">
import { MapPin, Briefcase, Code2, ExternalLink, Mail, Github, Linkedin } from 'lucide-vue-next'
import { experienceEntries } from '~/assets/data/experience'

useSeoMeta({
  title: 'About Snehal Maheshwari — Lead Software Engineer & AI Product Engineer',
  description: 'Snehal Maheshwari is a Lead Software Engineer based in Bengaluru, India, specializing in frontend systems, agentic AI, LLM evaluation, and production reliability.'
})
</script>

<template>
  <div class="min-h-screen bg-surface-0 text-slate-100 pb-24 pt-28">
    <div class="container mx-auto px-4 sm:px-6 max-w-4xl space-y-16">
      <!-- Profile Header -->
      <section class="space-y-6 border-b border-white/[0.08] pb-12">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div class="flex items-center gap-4">
            <div class="flex h-16 w-16 items-center justify-center rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 text-2xl font-bold text-sky-300 shadow-xl">
              SM
            </div>
            <div>
              <h1 class="text-3xl font-extrabold text-white sm:text-4xl tracking-tight">Snehal Maheshwari</h1>
              <p class="text-sm sm:text-base font-medium text-sky-400">Lead Software Engineer · AI Product Engineer</p>
              <div class="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                <MapPin class="h-3.5 w-3.5 text-slate-500" />
                <span>Bengaluru, India</span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <a
              href="https://github.com/snehal96"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Github class="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/snehal96"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Linkedin class="h-4 w-4 text-sky-400" />
              LinkedIn
            </a>
          </div>
        </div>

        <!-- Narrative positioning statement -->
        <div class="space-y-4 text-base text-slate-300 leading-relaxed font-normal">
          <p class="text-lg font-medium text-white">
            I build production web systems and AI-native applications, specializing in the intersection of frontend engineering, agent systems, and production reliability.
          </p>
          <p>
            With 7+ years of lead engineering experience across high-scale e-commerce, fintech, and AI products, I focus on end-to-end technical ownership: taking ambiguous AI problems from idea to production—understanding user constraints, designing stateful interfaces, building agent pipelines, evaluating LLM behavior, and iterating based on production traces.
          </p>
          <p>
            Whether architecting multi-tenant webhooks, building custom vision LLM pipelines, or establishing automated eval harnesses, my approach centers on shipping software people can rely on.
          </p>
        </div>
      </section>

      <!-- Focus Areas -->
      <section class="space-y-6">
        <h2 class="text-2xl font-bold text-white flex items-center gap-2.5">
          <Code2 class="h-5 w-5 text-sky-400" />
          Focus Areas
        </h2>

        <div class="grid gap-4 sm:grid-cols-2">
          <div class="rounded-xl border border-white/10 bg-surface-1/40 p-5 space-y-2">
            <h3 class="text-sm font-bold text-white">AI Product Engineering</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              Full-stack ownership across product discovery, system scoping, rapid prototyping, production deployment, and continuous evaluation loops.
            </p>
          </div>

          <div class="rounded-xl border border-white/10 bg-surface-1/40 p-5 space-y-2">
            <h3 class="text-sm font-bold text-white">Frontend Systems & Streaming UX</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              High-performance Vue 3, Nuxt 3, and React architectures designed to stream intermediate agent state and render generative UI components.
            </p>
          </div>

          <div class="rounded-xl border border-white/10 bg-surface-1/40 p-5 space-y-2">
            <h3 class="text-sm font-bold text-white">Agentic AI & MCP Tooling</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              Model Context Protocol (MCP) integrations, structured JSON schema guardrails, RAG retrieval pipelines, and multi-tool agent orchestration.
            </p>
          </div>

          <div class="rounded-xl border border-white/10 bg-surface-1/40 p-5 space-y-2">
            <h3 class="text-sm font-bold text-white">Evals & Production Reliability</h3>
            <p class="text-xs text-slate-300 leading-relaxed">
              LLM regression testing, agent execution tracing, tool selection precision benchmarks, and sub-3-second latency optimization.
            </p>
          </div>
        </div>
      </section>

      <!-- Professional Experience Timeline -->
      <section class="space-y-6">
        <h2 class="text-2xl font-bold text-white flex items-center gap-2.5">
          <Briefcase class="h-5 w-5 text-indigo-400" />
          Professional Experience
        </h2>

        <div class="space-y-6 border-l border-white/10 pl-6">
          <div
            v-for="exp in experienceEntries"
            :key="exp.company"
            class="relative space-y-2"
          >
            <div class="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border border-sky-400 bg-surface-0" />
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <h3 class="text-lg font-bold text-white">{{ exp.role }} <span class="text-sky-400">@ {{ exp.company }}</span></h3>
              <span class="font-mono text-xs text-slate-400">{{ exp.period }}</span>
            </div>
            <p class="text-xs text-slate-400 font-medium">{{ exp.location }}</p>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">{{ exp.description }}</p>
            <ul v-if="exp.highlights" class="space-y-1 pt-1">
              <li v-for="h in exp.highlights" :key="h" class="text-xs text-slate-400 flex items-start gap-2">
                <span class="h-1 w-1 rounded-full bg-slate-500 mt-1.5 shrink-0" />
                <span>{{ h }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
