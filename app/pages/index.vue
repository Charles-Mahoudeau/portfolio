<script setup lang="ts">
const { locale, t } = useI18n()

const { data: page } = await useAsyncData(
  () => `home-${locale.value}`,
  () =>
    queryCollection(`content_${locale.value}` as 'content_fr')
      .path('/')
      .first(),
)
const { data: projects } = await useAsyncData('featured-projects', () =>
  queryCollection('projects').where('featured', '=', true).order('order', 'ASC').all(),
)

useSeoMeta({
  title: () => page.value?.title,
  // The title already starts with my name: no "| Charles Mahoudeau" suffix.
  titleTemplate: '%s',
  description: () => page.value?.description,
  // Static previews of the hero, one per language (public/og/).
  ogImage: () => ({
    url: `/og/${locale.value}.png`,
    width: 1200,
    height: 630,
    type: 'image/png',
    alt: t('home.ogImageAlt'),
  }),
  twitterCard: 'summary_large_image',
})

// The domain lines step to the right, ending on the accent; class names stay literal for Tailwind.
const runStyles = ['text-fg', 'text-fg-faint md:pl-24 lg:pl-40', 'text-hazard md:pl-48 lg:pl-80']
</script>

<template>
  <main v-if="page" id="main">
    <section class="mx-auto max-w-page px-6 pt-22 pb-20 md:px-12">
      <h1 class="font-display text-display font-bold uppercase">
        <template v-for="(line, i) in page.hero?.title" :key="i"
          ><br v-if="i" />{{ line }}</template
        >
      </h1>
      <p class="mt-12 max-w-3xl text-lead font-medium text-fg-muted">{{ page.hero?.lead }}</p>
      <div class="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <UiButton :to="{ name: 'index', hash: '#work' }">{{ t('home.hero.cta') }}</UiButton>
        <UiButton :to="{ name: 'index', hash: '#contact' }" variant="link">
          {{ t('home.hero.contact') }}
        </UiButton>
      </div>
    </section>

    <UiSection id="about" :title="t('home.about.title')">
      <div class="mt-10 grid items-start gap-x-18 gap-y-10 lg:grid-cols-2">
        <div>
          <p class="text-lead font-medium">{{ page.about?.lead }}</p>
          <ContentRenderer
            :value="page"
            class="mt-7 [&_p]:mt-5 [&_p]:text-body [&_p]:text-fg-muted [&_p:first-child]:mt-0"
          />
        </div>
        <UiTerminalPanel :title="t('home.about.toolbox')">
          <dl>
            <div
              v-for="item in page.toolbox"
              :key="item.label"
              class="flex gap-5 border-t border-line py-3 first:border-t-0 first:pt-0"
            >
              <dt class="w-26 shrink-0 text-cyan">{{ item.label }}</dt>
              <dd class="text-fg">{{ item.value }}</dd>
            </div>
          </dl>
        </UiTerminalPanel>
      </div>
      <ul class="mt-14 border-b border-line">
        <li
          v-for="(run, i) in page.runs"
          :key="run.label"
          class="flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line py-5"
          :class="runStyles[i]"
        >
          <span
            class="inline-block font-display text-statement font-bold"
            :class="{ 'motion-safe:animate-glitch': i === runStyles.length - 1 }"
            >{{ run.label }}</span
          >
          <span class="font-mono text-label text-fg-subtle">{{ run.projects }}</span>
        </li>
      </ul>
    </UiSection>

    <UiSection id="journey" :title="t('home.journey.title')">
      <ol class="mt-8 border-b border-line">
        <li
          v-for="step in page.journey"
          :key="step.what"
          class="flex flex-col gap-x-12 gap-y-2 border-t border-line py-6 md:flex-row md:items-baseline"
        >
          <span
            class="font-mono text-label md:w-50 md:shrink-0"
            :class="step.current ? 'text-red' : 'text-cyan'"
            >{{ step.when }}</span
          >
          <p class="text-body">{{ step.what }}</p>
        </li>
      </ol>
    </UiSection>

    <UiSection id="work" :title="t('home.work.title')">
      <ProjectShowcase v-if="projects?.length" :projects="projects" :label="t('home.work.title')" />
    </UiSection>

    <ContactPanel />
  </main>
</template>
