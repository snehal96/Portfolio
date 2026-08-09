<script setup lang="ts">
import { Clock } from 'lucide-vue-next'
</script>

<template>
  <section class="relative border-t border-white/[0.08] bg-surface-1/30 py-16">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-surface-0/90 p-8 backdrop-blur-2xl">
        <div class="flex items-center gap-3 text-sky-400">
          <Clock class="h-5 w-5" />
          <span class="text-xs font-bold uppercase tracking-widest text-slate-400">Currently / Now</span>
        </div>

        <div class="mt-6 grid gap-6 md:grid-cols-3 border-t border-white/[0.06] pt-6">
          <div>
            <span class="text-xs font-semibold text-sky-400 uppercase tracking-wider">Building</span>
            <p class="mt-2 text-sm font-medium text-slate-200">
              AI Product Engineering Workbench & Model Context Protocol (MCP) integrations.
            </p>
          </div>

          <div>
            <span class="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Exploring</span>
            <p class="mt-2 text-sm font-medium text-slate-200">
              Agent execution tracing, LLM eval harnesses, and generative stateful UI architecture.
            </p>
          </div>

          <div>
            <span class="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Writing About</span>
            <p class="mt-2 text-sm font-medium text-slate-200">
              Frontend systems meet probabilistic AI, eval-driven workflows, and production reliability.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
