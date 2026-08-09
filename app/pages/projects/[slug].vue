<template>
  <div class="min-h-screen bg-[#07080d] text-slate-100 pb-24">
    <div v-if="project" class="container mx-auto px-4 sm:px-6 max-w-5xl pt-24 sm:pt-28">
      <!-- Back Navigation & Breadcrumb -->
      <div class="flex items-center justify-between gap-3 mb-8">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft class="w-4 h-4" />
          Back to all projects
        </NuxtLink>

        <!-- Category & Status badges -->
        <div class="flex items-center gap-2">
          <span class="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-300">
            {{ categoryLabel }}
          </span>
          <span class="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-emerald-300 capitalize">
            {{ project.type }}
          </span>
        </div>
      </div>

      <!-- Header Title & Tagline -->
      <header class="mb-10 space-y-4">
        <h1 class="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
          {{ project.title }}
        </h1>
        <p class="text-lg sm:text-2xl text-sky-400 font-semibold max-w-3xl leading-relaxed">
          {{ project.tagline }}
        </p>

        <!-- Stack Tags -->
        <div class="flex flex-wrap gap-2 pt-2">
          <span
            v-for="tech in project.stack"
            :key="tech"
            class="text-xs font-medium px-3 py-1 rounded-lg bg-white/[0.05] text-slate-300 border border-white/[0.1]"
          >
            {{ tech }}
          </span>
        </div>
      </header>

      <!-- Browser Mockup with Screenshot (Replaced iframe) -->
      <div class="mb-16 rounded-2xl border border-white/12 bg-[#0b0c13] overflow-hidden shadow-2xl shadow-black/80">
        <!-- Mockup Browser Bar -->
        <div class="flex items-center justify-between gap-2 px-3 sm:px-4 py-2.5 sm:py-3 border-b border-white/10 bg-white/[0.03]">
          <!-- Left Dots -->
          <div class="flex items-center gap-2 shrink-0">
            <div class="flex gap-1.5">
              <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500/80"></div>
              <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-500/80"></div>
              <div class="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500/80"></div>
            </div>
            <span class="hidden md:inline-block text-xs text-slate-400 font-medium ml-2">{{ project.title }} — Showcase</span>
          </div>

          <!-- Center URL Bar (Visible sm and above) -->
          <div class="hidden sm:flex flex-1 justify-center max-w-md mx-2">
            <div class="flex items-center gap-2 px-3 py-1 rounded-md bg-black/40 border border-white/10 text-xs text-slate-300 font-mono w-full truncate">
              <Lock class="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span class="truncate">{{ project.link }}</span>
            </div>
          </div>

          <!-- Right Action Buttons -->
          <div class="flex items-center gap-2 shrink-0 ml-auto">
            <button
              type="button"
              class="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 p-1.5 sm:px-2.5 sm:py-1 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
              title="Expand screenshot"
              @click="modalOpen = true"
            >
              <Maximize2 class="w-3.5 h-3.5" />
              <span class="hidden sm:inline">Expand</span>
            </button>
            <a
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3 py-1.5 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-300 active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              <span>Visit site</span>
              <ExternalLink class="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </div>

        <!-- High Resolution Screenshot Container -->
        <div
          class="group/img relative cursor-pointer overflow-hidden bg-black/60 max-h-[500px]"
          title="Click to view full screenshot"
          @click="modalOpen = true"
        >
          <img
            v-if="project.image && !imageFailed"
            :src="project.image"
            :alt="`${project.title} screenshot`"
            class="w-full h-auto object-cover object-top transition-transform duration-500 group-hover/img:scale-102"
            @error="imageFailed = true"
          />
          <div v-else class="flex h-72 w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-sky-900/30 to-[#0b0c13]">
            <p class="text-2xl font-bold text-white/90">{{ project.title }}</p>
            <p class="mt-2 text-sm text-slate-400">{{ project.tagline }}</p>
          </div>

          <div class="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover/img:opacity-100 backdrop-blur-[2px]">
            <span class="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/85 px-4 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md">
              <Maximize2 class="h-4 w-4" />
              View Full Screenshot
            </span>
          </div>
        </div>
      </div>

      <!-- Stats Grid (if present) -->
      <div v-if="project.stats && project.stats.length > 0" class="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16">
        <div v-for="stat in project.stats" :key="stat.label" class="p-6 rounded-2xl border border-white/10 bg-[#0b0c13] flex flex-col items-center justify-center text-center shadow-lg">
          <div class="text-3xl sm:text-4xl font-bold text-white mb-1">{{ stat.value }}</div>
          <div class="text-xs uppercase tracking-wider text-slate-400">{{ stat.label }}</div>
        </div>
      </div>

      <!-- Main Case Study Content Sections -->
      <div class="grid md:grid-cols-3 gap-10">
        <!-- Left 2-Column Main Narrative -->
        <div class="md:col-span-2 space-y-12">
          <!-- What & Description -->
          <section class="space-y-4">
            <h2 class="text-2xl font-bold text-white flex items-center gap-2.5">
              <Sparkles class="w-5 h-5 text-sky-400" />
              What is {{ project.title }}?
            </h2>
            <p class="text-slate-300 leading-relaxed text-base sm:text-lg font-normal">
              {{ project.what || project.description }}
            </p>
          </section>

          <!-- Key Features & Capabilities -->
          <section v-if="project.features && project.features.length > 0" class="space-y-4">
            <h2 class="text-2xl font-bold text-white flex items-center gap-2.5">
              <CheckCircle2 class="w-5 h-5 text-emerald-400" />
              Key Capabilities & Features
            </h2>
            <div class="grid gap-3">
              <div
                v-for="feat in project.features"
                :key="feat"
                class="flex items-start gap-3 p-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <Zap class="w-4 h-4 text-sky-400 mt-1 shrink-0" />
                <span class="text-slate-200 text-sm leading-relaxed">{{ feat }}</span>
              </div>
            </div>
          </section>

          <!-- FDE Case Study: Discovery & Initial Assumptions -->
          <section v-if="project.discovery" class="space-y-3 p-6 rounded-2xl border border-sky-500/20 bg-sky-500/5">
            <h2 class="text-xl font-bold text-sky-300 flex items-center gap-2">
              <Search class="w-5 h-5" />
              01. Discovery & Ambiguity
            </h2>
            <p class="text-slate-300 text-sm sm:text-base leading-relaxed">{{ project.discovery }}</p>
          </section>

          <!-- FDE Case Study: Constraints -->
          <section v-if="project.constraints && project.constraints.length > 0" class="space-y-3 p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="text-xl font-bold text-white flex items-center gap-2">
              <ShieldAlert class="w-5 h-5 text-amber-400" />
              02. Technical & Product Constraints
            </h2>
            <ul class="grid gap-2">
              <li v-for="c in project.constraints" :key="c" class="flex items-start gap-2.5 text-slate-300 text-xs sm:text-sm">
                <span class="h-1.5 w-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                <span>{{ c }}</span>
              </li>
            </ul>
          </section>

          <!-- FDE Case Study: Prototype & Early Failures -->
          <section v-if="project.prototype || project.failure" class="grid gap-4 sm:grid-cols-2">
            <div v-if="project.prototype" class="p-5 rounded-xl border border-white/10 bg-white/[0.02] space-y-2">
              <h3 class="text-sm font-bold text-slate-200 uppercase tracking-wider">03. Rapid Prototype</h3>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">{{ project.prototype }}</p>
            </div>
            <div v-if="project.failure" class="p-5 rounded-xl border border-red-500/20 bg-red-500/5 space-y-2">
              <h3 class="text-sm font-bold text-red-300 uppercase tracking-wider">04. What Broke & Failed</h3>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">{{ project.failure }}</p>
            </div>
          </section>

          <!-- Technical Challenge & Solution -->
          <section v-if="project.challenge || project.solution || project.architecture" class="space-y-6">
            <div v-if="project.architecture" class="p-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 space-y-3">
              <h3 class="text-lg font-bold text-indigo-300 flex items-center gap-2">
                <Cpu class="w-5 h-5" />
                05. Production System Architecture
              </h3>
              <div class="p-4 rounded-xl border border-indigo-500/30 bg-black/60 font-mono text-xs text-indigo-200 leading-relaxed overflow-x-auto">
                {{ project.architecture }}
              </div>
            </div>

            <div v-if="project.challenge" class="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 space-y-2">
              <h3 class="text-lg font-bold text-amber-300 flex items-center gap-2">
                <AlertCircle class="w-4 h-4" />
                Engineering Challenge
              </h3>
              <p class="text-slate-300 text-sm leading-relaxed">{{ project.challenge }}</p>
            </div>

            <div v-if="project.solution" class="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 space-y-2">
              <h3 class="text-lg font-bold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4" />
                Architecture & Solution
              </h3>
              <p class="text-slate-300 text-sm leading-relaxed">{{ project.solution }}</p>
            </div>
          </section>

          <!-- FDE Case Study: Evaluation, Production & Iteration -->
          <section v-if="project.evaluation || project.production || project.iteration" class="space-y-4">
            <div v-if="project.evaluation" class="p-5 rounded-xl border border-sky-500/20 bg-sky-500/5 space-y-2">
              <h3 class="text-sm font-bold text-sky-300 uppercase tracking-wider">06. Evaluation & Benchmark Suite</h3>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">{{ project.evaluation }}</p>
            </div>

            <div v-if="project.production" class="p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 space-y-2">
              <h3 class="text-sm font-bold text-emerald-300 uppercase tracking-wider">07. Production Rollout & Tracing</h3>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">{{ project.production }}</p>
            </div>

            <div v-if="project.iteration" class="p-5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 space-y-2">
              <h3 class="text-sm font-bold text-indigo-300 uppercase tracking-wider">08. User Feedback & Continuous Iteration</h3>
              <p class="text-slate-300 text-xs sm:text-sm leading-relaxed">{{ project.iteration }}</p>
            </div>
          </section>

          <!-- How it Works -->
          <section v-if="project.how" class="space-y-4">
            <h2 class="text-2xl font-bold text-white flex items-center gap-2.5">
              <Cpu class="w-5 h-5 text-indigo-400" />
              How it works
            </h2>
            <p class="text-slate-300 leading-relaxed text-base">{{ project.how }}</p>
          </section>

          <!-- Why it was Built -->
          <section v-if="project.why" class="space-y-4">
            <h2 class="text-2xl font-bold text-white flex items-center gap-2.5">
              <Target class="w-5 h-5 text-amber-400" />
              Why it was built
            </h2>
            <p class="text-slate-300 leading-relaxed text-base">{{ project.why }}</p>
          </section>
        </div>

        <!-- Right 1-Column Metadata Sidebar -->
        <div class="space-y-6">
          <!-- Target Audience -->
          <section v-if="project.whoFor" class="p-6 rounded-2xl border border-white/10 bg-[#0b0c13] shadow-lg space-y-3">
            <h3 class="text-base font-bold text-white flex items-center gap-2">
              <Users class="w-4 h-4 text-indigo-400" />
              Target Audience
            </h3>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">{{ project.whoFor }}</p>
          </section>

          <!-- Project Specs -->
          <div class="p-6 rounded-2xl border border-white/10 bg-[#0b0c13] shadow-lg space-y-4">
            <h3 class="text-base font-bold text-white border-b border-white/10 pb-3">Project Specs</h3>
            <dl class="space-y-3 text-xs sm:text-sm">
              <div v-if="project.category">
                <dt class="text-slate-400 text-xs mb-0.5">Category</dt>
                <dd class="text-slate-200 font-medium capitalize">{{ categoryLabel }}</dd>
              </div>
              <div v-if="project.type">
                <dt class="text-slate-400 text-xs mb-0.5">Status</dt>
                <dd class="text-slate-200 font-medium capitalize">{{ project.type }}</dd>
              </div>
              <div v-if="project.link">
                <dt class="text-slate-400 text-xs mb-0.5">Live Host</dt>
                <dd class="text-sky-400 font-mono font-medium truncate">{{ hostLabel }}</dd>
              </div>
            </dl>

            <a
              :href="project.link"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-300 mt-2"
            >
              Launch live application
              <ExternalLink class="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom Next / Previous Case Study Nav -->
      <div class="mt-20 pt-8 border-t border-white/10 flex items-center justify-between gap-4">
        <NuxtLink
          v-if="prevProject"
          :to="`/projects/${prevProject.slug}`"
          class="group flex flex-col items-start gap-1 p-4 rounded-xl border border-white/10 bg-[#0b0c13] hover:border-sky-500/30 transition-all max-w-[48%]"
        >
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <ChevronLeft class="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            Previous Case Study
          </span>
          <span class="text-sm font-bold text-white group-hover:text-sky-400 transition-colors truncate w-full">
            {{ prevProject.title }}
          </span>
        </NuxtLink>

        <div v-else />

        <NuxtLink
          v-if="nextProject"
          :to="`/projects/${nextProject.slug}`"
          class="group flex flex-col items-end text-right gap-1 p-4 rounded-xl border border-white/10 bg-[#0b0c13] hover:border-sky-500/30 transition-all max-w-[48%]"
        >
          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
            Next Case Study
            <ChevronRight class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
          <span class="text-sm font-bold text-white group-hover:text-sky-400 transition-colors truncate w-full">
            {{ nextProject.title }}
          </span>
        </NuxtLink>
      </div>
    </div>

    <div v-else class="container mx-auto px-5 sm:px-6 max-w-5xl pt-32 text-center">
      <h1 class="text-3xl font-bold text-white mb-4">Project not found</h1>
      <NuxtLink to="/projects" class="text-sky-400 hover:underline">Return to all projects</NuxtLink>
    </div>

    <!-- Full Resolution Lightbox Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="modalOpen"
          class="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          @click.self="modalOpen = false"
        >
          <div class="relative flex max-h-[90vh] max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c13] shadow-2xl">
            <div class="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span class="text-sm font-semibold text-white">{{ project?.title }} — Screenshot Preview</span>
              <button
                type="button"
                class="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                @click="modalOpen = false"
              >
                <X class="h-5 w-5" />
              </button>
            </div>
            <div class="overflow-auto p-2">
              <img
                :src="project?.image"
                :alt="`${project?.title} full screenshot`"
                class="h-auto max-h-[75vh] w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import {
  ArrowLeft,
  ExternalLink,
  Lock,
  Sparkles,
  Cpu,
  Target,
  Users,
  CheckCircle2,
  AlertCircle,
  Zap,
  Maximize2,
  X,
  Search,
  ShieldAlert,
  ChevronLeft,
  ChevronRight
} from 'lucide-vue-next'
import { useProjectFilters } from '~/composables/useProjectFilters'

const route = useRoute()
const { projects } = useProjectFilters()

const imageFailed = ref(false)
const modalOpen = ref(false)

const projectIndex = computed(() => {
  return projects.findIndex(p => p.slug === route.params.slug)
})

const project = computed(() => {
  return projectIndex.value !== -1 ? projects[projectIndex.value] : null
})

const prevProject = computed(() => {
  if (projectIndex.value > 0) return projects[projectIndex.value - 1]
  return null
})

const nextProject = computed(() => {
  if (projectIndex.value !== -1 && projectIndex.value < projects.length - 1) {
    return projects[projectIndex.value + 1]
  }
  return null
})

const hostLabel = computed(() => {
  if (!project.value) return ''
  try {
    return new URL(project.value.link).hostname.replace(/^www\./, '')
  } catch {
    return 'Live product'
  }
})

const categoryLabel = computed(() => {
  if (!project.value) return ''
  const c = project.value.category
  if (c === 'ai') return 'AI & consumer'
  if (c === 'b2b') return 'B2B & brands'
  if (c === 'tools') return 'Tools & platforms'
  return c || ''
})

useHead({
  title: project.value ? `${project.value.title} — Case Study` : 'Project Not Found',
})
</script>