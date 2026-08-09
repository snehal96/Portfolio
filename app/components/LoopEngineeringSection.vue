<script setup lang="ts">
import { ref } from 'vue'

const steps = [
  {
    num: '01',
    name: 'Build',
    title: 'Prototype & Architect',
    desc: 'Scoping the ambiguous problem, selecting initial LLM/tool architectures, and creating rapid proof-of-concept prototypes.'
  },
  {
    num: '02',
    name: 'Deploy',
    title: 'Production Integration',
    desc: 'Shipping frontend surfaces, serverless endpoints, streaming state pipelines, and Model Context Protocol (MCP) integrations.'
  },
  {
    num: '03',
    name: 'Trace',
    title: 'Execution Observability',
    desc: 'Logging step-by-step agent trajectories, tool selections, raw context payloads, and token latency breakdowns.'
  },
  {
    num: '04',
    name: 'Eval',
    title: 'Quantitative Benchmark',
    desc: 'Running automated evaluation harnesses to score tool selection precision, argument accuracy, and task completion metrics.'
  },
  {
    num: '05',
    name: 'Analyze',
    title: 'Failure Root-Cause',
    desc: 'Diagnosing edge cases, prompt ambiguities, hallucinated arguments, or context window clutter from production runs.'
  },
  {
    num: '06',
    name: 'Improve',
    title: 'Iterate & Regress Test',
    desc: 'Refining system prompts, updating tool guardrails, improving retrieval logic, and running automated regression suites.'
  }
]

const activeStep = ref(0)
</script>

<template>
  <section class="relative border-t border-white/[0.08] bg-surface-1/40 py-20">
    <div class="container mx-auto px-4 sm:px-6">
      <div class="mx-auto max-w-3xl text-center">
        <div class="inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-indigo-300">
          Personal Framework
        </div>
        <h2 class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          The AI Engineering Loop
        </h2>
        <p class="mt-3 text-base text-slate-400 sm:text-lg">
          Moving beyond "one-and-done" prompt tuning. Reliable AI products require a continuous cycle from prototype to production evaluation.
        </p>
      </div>

      <!-- Interactive Stepper -->
      <div class="mt-14 max-w-5xl mx-auto">
        <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
          <button
            v-for="(step, idx) in steps"
            :key="step.name"
            type="button"
            class="group relative flex flex-col items-center rounded-xl border p-4 text-center transition-all duration-300"
            :class="activeStep === idx 
              ? 'border-indigo-500 bg-indigo-500/10 text-white shadow-lg shadow-indigo-500/10' 
              : 'border-white/10 bg-surface-0/60 text-slate-400 hover:border-white/20 hover:bg-surface-0'"
            @click="activeStep = idx"
          >
            <span class="text-xs font-bold font-mono tracking-widest text-indigo-400">{{ step.num }}</span>
            <span class="mt-1 text-sm font-semibold text-slate-200">{{ step.name }}</span>
            <div
              v-if="activeStep === idx"
              class="absolute -bottom-1.5 h-1 w-8 rounded-full bg-indigo-400"
            />
          </button>
        </div>

        <!-- Active Step Details Card -->
        <div class="mt-8 rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/30 to-surface-0/80 p-8 backdrop-blur-2xl">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div class="flex items-center gap-3">
                <span class="rounded-lg bg-indigo-500/20 px-3 py-1 font-mono text-sm font-bold text-indigo-300">
                  Step {{ steps[activeStep].num }}
                </span>
                <h3 class="text-2xl font-bold text-white">{{ steps[activeStep].title }}</h3>
              </div>
              <p class="mt-4 text-base leading-relaxed text-slate-300 max-w-3xl">
                {{ steps[activeStep].desc }}
              </p>
            </div>

            <div class="shrink-0 flex items-center gap-2 text-xs font-mono text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-xl px-4 py-3">
              <span>Loop → Next Phase</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
