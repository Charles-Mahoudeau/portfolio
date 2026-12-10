<script setup lang="ts">
const head = useLocaleHead()
</script>

<template>
  <Html :lang="head.htmlAttrs.lang" :dir="head.htmlAttrs.dir">
    <Body class="bg-white text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
      <NuxtPage />
    </Body>
  </Html>
</template>
