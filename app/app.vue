<script setup lang="ts">
const head = useLocaleHead()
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
