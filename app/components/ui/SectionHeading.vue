<script setup lang="ts">
const { level = 2 } = defineProps<{ level?: 2 | 3 }>()
</script>

<template>
  <component
    :is="`h${level}`"
    class="flex items-center gap-5 font-display text-title font-bold tracking-wide uppercase sm:text-heading"
  >
    <span aria-hidden="true" class="h-4.5 w-8.5 shrink-0 bg-hazard slant" />
    <span class="min-w-0"><slot /></span>
    <!-- The rule needs room: hidden on small screens, where headings may wrap. -->
    <span aria-hidden="true" class="mt-1.5 hidden min-w-16 flex-1 sm:flex">
      <span class="h-0.5 flex-1 bg-line" />
      <span class="h-0.5 w-7 bg-red" />
    </span>
  </component>
</template>
