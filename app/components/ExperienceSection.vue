<template>
  <section id="experience" class="py-24 border-t border-slate-200 dark:border-white/[0.04]">
    <div class="container mx-auto px-5 sm:px-6 max-w-4xl">
      <div class="mb-16">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white tracking-tight mb-4">
          Professional Experience
        </h2>
        <p class="text-slate-600 dark:text-slate-400 text-lg">
          A timeline of my roles, responsibilities, and the technologies I've worked with.
        </p>
      </div>

      <div class="relative border-l border-slate-200 dark:border-white/10 ml-4 md:ml-0 md:border-none">
        <div class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-white/10 -translate-x-1/2"></div>
        
        <div class="space-y-12">
          <div v-for="(job, index) in experienceData" :key="index" class="relative flex flex-col md:flex-row items-start md:items-center md:justify-between group">
            
            <!-- Timeline Dot -->
            <div class="absolute -left-[21px] md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 dark:border-surface-0 bg-white dark:bg-surface-1 shadow z-10 transition-colors duration-300 group-hover:border-sky-500/30 group-hover:bg-sky-50 dark:group-hover:bg-sky-500/10">
              <Briefcase class="w-4 h-4 text-slate-400 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors" />
            </div>

            <!-- Content Card -->
            <div 
              class="w-full md:w-[calc(50%-2.5rem)] pl-8 md:pl-0 p-6 rounded-2xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/[0.04] shadow-sm dark:shadow-none transition-colors"
              :class="index % 2 === 0 ? 'md:mr-auto md:text-right' : 'md:ml-auto md:text-left'"
            >
              <div class="flex flex-col gap-2 mb-4" :class="index % 2 === 0 ? 'md:items-end' : 'md:items-start'">
                <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 text-xs font-medium whitespace-nowrap mb-2">
                  <Calendar class="w-3.5 h-3.5 opacity-70" />
                  {{ job.duration }}
                </div>
                <h3 class="text-xl font-bold text-slate-900 dark:text-white">{{ job.role }}</h3>
                <div class="text-sky-600 dark:text-sky-400 font-medium">{{ job.company }}</div>
              </div>
              
              <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                {{ job.description }}
              </p>

              <div class="flex flex-wrap gap-2" :class="index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'">
                <span
                  v-for="tech in job.stack"
                  :key="tech"
                  class="text-[11px] font-medium px-2 py-1 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-white/[0.06]"
                >
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Briefcase, Calendar } from 'lucide-vue-next'
import experienceData from '~/assets/data/experience.json'
</script>