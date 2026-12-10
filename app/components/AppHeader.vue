<script setup lang="ts">
const { t, locale, locales } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const links = [
  { hash: '#work', label: 'nav.work' },
  { hash: '#journey', label: 'nav.journey' },
  { hash: '#contact', label: 'nav.contact' },
]
const other = computed(() => locales.value.find((l) => l.code !== locale.value)!)
</script>

<template>
  <header id="top" class="border-b border-line-soft">
    <div
      class="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-5 md:px-12"
    >
      <NuxtLinkLocale
        :to="{ name: 'index' }"
        class="inline-block py-3 font-display text-body font-bold motion-safe:animate-glitch"
      >
        Charles Mahoudeau
      </NuxtLinkLocale>
      <nav :aria-label="t('nav.label')">
        <ul class="flex flex-wrap items-center gap-x-7">
          <li v-for="link in links" :key="link.hash">
            <NuxtLinkLocale
              :to="{ name: 'index', hash: link.hash }"
              class="block py-3 text-ui transition-colors hover:text-cyan"
            >
              {{ t(link.label) }}
            </NuxtLinkLocale>
          </li>
          <li>
            <NuxtLink
              :to="switchLocalePath(other.code)"
              :hreflang="other.language"
              :lang="other.language"
              :aria-label="other.name"
              class="block py-3 font-mono text-label text-fg-subtle uppercase transition-colors hover:text-cyan"
            >
              {{ other.code }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
