<script setup lang="ts">
const { locale } = useI18n()
const { data: page } = await useAsyncData(
  () => `home-${locale.value}`,
  () =>
    queryCollection(`content_${locale.value}` as 'content_fr')
      .path('/')
      .first(),
)

useSeoMeta({ title: () => page.value?.title, description: () => page.value?.description })
</script>

<template>
  <main class="mx-auto max-w-3xl px-6 py-24">
    <ContentRenderer v-if="page" :value="page" class="prose" />
    <p class="mt-8 font-mono text-label text-fg-subtle">{{ $t('home.wip') }}</p>
  </main>
</template>
