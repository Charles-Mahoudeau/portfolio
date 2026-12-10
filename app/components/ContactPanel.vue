<script setup lang="ts">
const { t } = useI18n()
const { contact } = useAppConfig()
const [emailUser, emailDomain] = contact.email.split('@')

const links = computed(() => [
  { label: 'GitHub', value: `@${contact.github}`, href: `https://github.com/${contact.github}` },
  {
    label: 'LinkedIn',
    value: `in/${contact.linkedin}`,
    href: `https://www.linkedin.com/in/${contact.linkedin}/`,
  },
  {
    label: t('home.contact.cv'),
    value: t('home.contact.cvFormat'),
    href: contact.cv,
    hreflang: 'fr',
  },
])

const copied = ref(false)
let reset: ReturnType<typeof setTimeout> | undefined

async function copy() {
  await navigator.clipboard.writeText(contact.email)
  copied.value = true
  clearTimeout(reset)
  reset = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
  <section id="contact" aria-labelledby="contact-title" class="mt-16 bg-hazard text-ink">
    <div aria-hidden="true" class="h-3.5 hazard-stripes" />
    <div class="mx-auto max-w-page px-6 pt-20 pb-14 md:px-12">
      <h2 id="contact-title" class="text-subtitle font-medium">{{ t('home.contact.title') }}</h2>
      <div
        class="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-y-2 border-ink py-7"
      >
        <!-- Narrow screens break after the @, never inside a word. -->
        <a
          :href="`mailto:${contact.email}`"
          class="font-display text-statement font-bold underline-offset-8 hover:underline"
          >{{ emailUser }}@<wbr />{{ emailDomain }}</a
        >
        <button
          type="button"
          class="min-h-11 cursor-pointer font-mono text-label underline underline-offset-4"
          @click="copy"
        >
          {{ copied ? t('home.contact.copied') : t('home.contact.copy') }}
        </button>
        <span class="sr-only" aria-live="polite">{{ copied ? t('home.contact.copied') : '' }}</span>
      </div>
      <ul class="mt-10 grid gap-8 sm:grid-cols-3">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            :hreflang="link.hreflang"
            target="_blank"
            rel="noopener"
            class="block py-2 underline-offset-6 hover:underline"
          >
            <span class="block font-mono text-label">{{ link.label }}</span>
            <span class="mt-2 block text-subtitle">{{ link.value }}</span>
            <span class="sr-only">{{ t('newTab') }}</span>
          </a>
        </li>
      </ul>
    </div>
    <footer class="border-t border-ink/35">
      <div
        class="mx-auto flex max-w-page flex-wrap justify-between gap-3 px-6 py-6 font-mono text-label md:px-12"
      >
        <span>© Charles Mahoudeau</span>
        <a href="#top" class="py-1 underline-offset-4 hover:underline">{{
          t('home.contact.backToTop')
        }}</a>
      </div>
    </footer>
  </section>
</template>
