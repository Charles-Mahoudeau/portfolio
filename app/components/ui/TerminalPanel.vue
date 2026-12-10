<script setup lang="ts">
const { title, cursor = true } = defineProps<{
  /** Shown in the title bar, usually a file or command name. */
  title: string
  cursor?: boolean
}>()
</script>

<template>
  <div class="bg-cyan-edge p-px chamfer-md">
    <figure class="bg-ink chamfer-md">
      <figcaption
        class="flex items-center justify-between gap-4 bg-cyan-ink px-6 py-2.5 font-mono text-label text-cyan"
      >
        <span>{{ title }}</span>
        <span aria-hidden="true" class="flex gap-1">
          <span class="h-1.25 w-3.5 bg-hazard" />
          <span class="h-1.25 w-3.5 bg-cyan" />
          <span class="h-1.25 w-3.5 bg-red" />
        </span>
      </figcaption>
      <div class="scanlines-cyan px-6 py-5 font-mono text-code whitespace-pre-wrap text-fg-muted">
        <slot />
        <span v-if="cursor" aria-hidden="true" class="block text-hazard motion-safe:animate-blink"
          >█</span
        >
      </div>
    </figure>
  </div>
</template>
