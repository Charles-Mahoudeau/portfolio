<script setup lang="ts">
// Dev-only page (excluded from production builds in nuxt.config.ts), so it is not translated.
import css from '~/assets/css/main.css?raw'

useSeoMeta({ title: 'Styleguide', description: 'Design tokens and components.', robots: 'noindex' })

const colors = Object.entries(parseColorTokens(css))
const pairs = contrastPairs.map((p) => {
  const tokens = Object.fromEntries(colors)
  const ratio = contrastRatio(tokens[p.fg]!, tokens[p.bg]!)
  return { ...p, ratio: ratio.toFixed(2), pass: ratio >= p.min }
})

const tabs = [
  { value: 'first', label: 'First' },
  { value: 'second', label: 'Second' },
  { value: 'third', label: 'Third' },
]

const terminal = [
  '$ gotcha',
  '',
  'search > backup',
  '  backup-db.sh      database dump',
  '  backup-home.sh    sync to remote',
]

const type = [
  {
    token: 'display',
    classes: 'font-display text-display font-bold uppercase',
    sample: 'Software engineer',
  },
  {
    token: 'statement',
    classes: 'font-display text-statement font-bold',
    sample: 'Runs in a terminal',
  },
  {
    token: 'heading',
    classes: 'font-display text-heading font-bold tracking-wide uppercase',
    sample: 'Section',
  },
  { token: 'title', classes: 'font-display text-title font-bold', sample: 'gotcha-sh-agent' },
  {
    token: 'lead',
    classes: 'text-lead font-medium',
    sample: 'I build tools, games and the servers they run on.',
  },
  { token: 'subtitle', classes: 'text-subtitle', sample: 'Building a terminal UI with Bubble Tea' },
  {
    token: 'body',
    classes: 'text-body text-fg-muted',
    sample: 'Body copy sits in muted grey at a generous size.',
  },
  { token: 'ui', classes: 'text-ui', sample: 'Navigation, buttons and links' },
  { token: 'code', classes: 'font-mono text-code', sample: '$ gotcha search backup' },
  { token: 'label', classes: 'font-mono text-label text-cyan', sample: 'Go, Bubble Tea v2' },
]
</script>

<template>
  <main id="main" class="mx-auto max-w-page px-6 py-20 md:px-12">
    <p class="font-mono text-label text-fg-subtle">dev only</p>
    <h1 class="mt-4 font-display text-display font-bold uppercase">Styleguide</h1>
    <p class="mt-8 max-w-2xl text-lead font-medium text-fg-muted">
      Tokens live in <code class="font-mono text-cyan">main.css</code>. Use these, never raw values.
    </p>

    <section class="mt-24">
      <UiSectionHeading>Color</UiSectionHeading>
      <ul class="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
        <li v-for="[name, hex] in colors" :key="name">
          <div class="h-20 border border-line" :style="{ backgroundColor: hex }" />
          <p class="mt-2 text-ui">{{ name }}</p>
          <p class="font-mono text-label text-fg-subtle">{{ hex }}</p>
        </li>
      </ul>

      <h3 class="mt-16 font-mono text-label text-cyan">contrast pairs (WCAG AA)</h3>
      <ul class="mt-4 border-t border-line">
        <li
          v-for="p in pairs"
          :key="`${p.fg}-${p.bg}`"
          class="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-line py-3"
        >
          <span
            class="w-40 px-3 py-1 text-ui"
            :style="{ color: `var(--color-${p.fg})`, backgroundColor: `var(--color-${p.bg})` }"
            >{{ p.fg }}</span
          >
          <span class="w-28 font-mono text-label text-fg-subtle">on {{ p.bg }}</span>
          <span class="font-mono text-label">{{ p.ratio }}:1 (min {{ p.min }})</span>
          <span class="font-mono text-label" :class="p.pass ? 'text-cyan' : 'text-red'">{{
            p.pass ? 'pass' : 'FAIL'
          }}</span>
        </li>
      </ul>
    </section>

    <section class="mt-24">
      <UiSectionHeading>Type</UiSectionHeading>
      <ul class="mt-10 border-t border-line">
        <li
          v-for="t in type"
          :key="t.token"
          class="flex flex-wrap items-baseline gap-x-10 gap-y-2 border-b border-line py-6"
        >
          <span class="w-24 font-mono text-label text-fg-subtle">{{ t.token }}</span>
          <span class="min-w-0 flex-1" :class="t.classes">{{ t.sample }}</span>
        </li>
      </ul>
    </section>

    <section class="mt-24">
      <UiSectionHeading>Shape and texture</UiSectionHeading>
      <div class="mt-10 grid gap-8 sm:grid-cols-3">
        <div v-for="c in ['chamfer-sm', 'chamfer-md', 'chamfer-lg']" :key="c">
          <div class="h-32 bg-panel" :class="c" />
          <p class="mt-2 font-mono text-label text-fg-subtle">{{ c }}</p>
        </div>
        <div>
          <div class="h-32 bg-hazard hazard-stripes" />
          <p class="mt-2 font-mono text-label text-fg-subtle">bg-hazard hazard-stripes</p>
        </div>
        <div>
          <div class="h-32 bg-panel scanlines-cyan" />
          <p class="mt-2 font-mono text-label text-fg-subtle">scanlines-cyan</p>
        </div>
        <div>
          <div class="flex h-32 items-center gap-5 bg-panel px-6">
            <span class="h-4.5 w-8.5 bg-hazard slant" />
            <span class="h-0.5 flex-1 bg-line" />
            <span class="h-0.5 w-7 bg-red" />
          </div>
          <p class="mt-2 font-mono text-label text-fg-subtle">slant, rules</p>
        </div>
      </div>
      <p class="mt-8 text-body text-fg-muted">
        No rounded corners and no shadows: those tokens are reset. The page carries
        <code class="font-mono text-cyan">scanlines</code> globally (app.vue).
      </p>
    </section>

    <section class="mt-24">
      <UiSectionHeading>Motion</UiSectionHeading>
      <div class="mt-10 flex flex-wrap items-end gap-16">
        <div>
          <p class="inline-block font-display text-statement font-bold motion-safe:animate-glitch">
            Glitch
          </p>
          <p class="mt-2 font-mono text-label text-fg-subtle">
            motion-safe:animate-glitch (bright text only)
          </p>
        </div>
        <div>
          <p class="font-mono text-code text-hazard motion-safe:animate-blink">█</p>
          <p class="mt-2 font-mono text-label text-fg-subtle">motion-safe:animate-blink</p>
        </div>
      </div>
      <p class="mt-8 text-body text-fg-muted">
        Motion stays rare. Every animation is off under prefers-reduced-motion.
      </p>
    </section>

    <section class="mt-24">
      <UiSectionHeading>Components</UiSectionHeading>
      <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <UiButton to="/">See the work</UiButton>
        <UiButton variant="link">Get in touch</UiButton>
      </div>
      <p class="mt-2 font-mono text-label text-fg-subtle">UiButton: primary, link</p>

      <div class="mt-12 max-w-2xl">
        <UiTerminalPanel title="gotcha-sh-agent">
          <!-- prettier-ignore -->
          <div v-for="(line, i) in terminal" :key="i" class="whitespace-pre" :class="{ 'text-hazard': line.startsWith('search') }">{{ line || ' ' }}</div>
        </UiTerminalPanel>
      </div>
      <p class="mt-2 font-mono text-label text-fg-subtle">UiTerminalPanel</p>

      <div class="mt-12 border border-line-soft">
        <UiSection id="styleguide-section" title="Section">
          <p class="mt-6 text-body text-fg-muted">Page section: anchor id, heading, top rule.</p>
        </UiSection>
      </div>
      <p class="mt-2 font-mono text-label text-fg-subtle">UiSection</p>

      <UiTabs
        :items="tabs"
        label="Styleguide tabs"
        class="mt-12 grid items-start gap-10 md:grid-cols-2"
      >
        <template #panel="{ index }">
          <p class="text-lead font-medium">{{ tabs[index]?.label }} panel</p>
          <p class="mt-4 text-body text-fg-muted">Arrow keys move between tabs.</p>
        </template>
      </UiTabs>
      <p class="mt-2 font-mono text-label text-fg-subtle">UiTabs (Reka UI)</p>
    </section>

    <section class="mt-24 bg-hazard text-ink">
      <div class="h-3.5 hazard-stripes" />
      <div class="px-8 py-16">
        <p class="font-mono text-label">Closing panel</p>
        <p class="mt-4 font-display text-statement font-bold">Hazard ends a page</p>
      </div>
    </section>
  </main>
</template>
