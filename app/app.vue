<script setup lang="ts">
const head = useLocaleHead()
// hreflang alternates and og:locale:alternate for the other language.
useHead(() => ({ link: head.value.link, meta: head.value.meta }))
</script>

<template>
  <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
    <Body>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
      <div aria-hidden="true" class="pointer-events-none fixed inset-0 z-50 scanlines" />
    </Body>
  </Html>
</template>
