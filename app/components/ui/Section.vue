<script setup lang="ts">
const { id, title } = defineProps<{
  /** Anchor id; the heading gets `${id}-title`. */
  id: string
  title: string
}>()
</script>

<template>
  <section
    :id="id"
    :aria-labelledby="`${id}-title`"
    class="mx-auto max-w-page border-t border-line-soft px-6 py-16 md:px-12 md:py-18"
  >
    <UiSectionHeading :id="`${id}-title`">{{ title }}</UiSectionHeading>
    <slot />
  </section>
</template>
