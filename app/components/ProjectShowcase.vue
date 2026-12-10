<script setup lang="ts">
import type { ProjectsCollectionItem } from '@nuxt/content'

const { projects, label } = defineProps<{
  projects: ProjectsCollectionItem[]
  /** Accessible name of the tab list. */
  label: string
}>()

const { locale, t } = useI18n()
const number = (i: number) => String(i + 1).padStart(2, '0')
const description = (p: ProjectsCollectionItem) => p.description[locale.value as 'fr' | 'en']
const linkClass =
  'font-mono text-label text-fg-subtle underline-offset-4 hover:text-hazard hover:underline'
const tabs = computed(() => projects.map((p) => ({ value: p.stem, label: p.name })))
</script>

<template>
  <!-- md and up: a tab list on the left, the selected project on the right. -->
  <UiTabs
    :items="tabs"
    :label="label"
    class="mt-10 hidden items-start gap-14 md:grid md:grid-cols-2"
  >
    <template #panel="{ index }">
      <template v-if="projects[index]">
        <div class="flex items-start justify-between gap-4">
          <p class="pt-2 font-mono text-label text-fg-subtle">{{ projects[index].stack }}</p>
          <p
            aria-hidden="true"
            class="font-display text-statement leading-none font-bold text-line"
          >
            {{ number(index) }}
          </p>
        </div>
        <p class="mt-6 min-h-40 text-lead font-medium">{{ description(projects[index]) }}</p>
        <UiTerminalPanel :title="projects[index].terminal.title" class="mt-6">
          <!-- prettier-ignore -->
          <div v-for="(line, j) in projects[index].terminal.lines" :key="j" class="whitespace-pre" :class="{ 'text-hazard': line.highlight }">{{ line.text || ' ' }}</div>
        </UiTerminalPanel>
        <ul v-if="projects[index].links?.length" class="mt-6 flex flex-wrap gap-x-6 gap-y-2">
          <li v-for="link in projects[index].links" :key="link.url">
            <a :href="link.url" target="_blank" rel="noopener" :class="linkClass"
              >{{ link.label }} <span aria-hidden="true">↗</span
              ><span class="sr-only"> {{ t('newTab') }}</span></a
            >
          </li>
        </ul>
      </template>
    </template>
  </UiTabs>

  <!-- Small screens: a plain list, no tabs. -->
  <ol class="mt-10 border-t border-line md:hidden">
    <li v-for="(p, i) in projects" :key="p.stem" class="border-b border-line py-6">
      <div class="flex items-baseline gap-4">
        <span class="font-mono text-label text-fg-subtle">{{ number(i) }}</span>
        <h3 class="font-display text-title font-bold">{{ p.name }}</h3>
      </div>
      <p class="mt-2 font-mono text-label text-fg-subtle">{{ p.stack }}</p>
      <p class="mt-3 text-body text-fg-muted">{{ description(p) }}</p>
      <ul v-if="p.links?.length" class="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        <li v-for="link in p.links" :key="link.url">
          <a :href="link.url" target="_blank" rel="noopener" :class="linkClass"
            >{{ link.label }} <span aria-hidden="true">↗</span
            ><span class="sr-only"> {{ t('newTab') }}</span></a
          >
        </li>
      </ul>
    </li>
  </ol>
</template>
