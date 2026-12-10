<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

const { to = undefined, variant = 'primary' } = defineProps<{
  /** Localized route; without it the button renders a <button>. */
  to?: RouteLocationRaw
  variant?: 'primary' | 'link'
}>()

const NuxtLinkLocale = resolveComponent('NuxtLinkLocale')
</script>

<template>
  <component
    :is="to ? NuxtLinkLocale : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :class="
      variant === 'primary'
        ? 'inline-flex min-h-13 cursor-pointer items-center bg-hazard px-7 text-ui font-medium text-ink chamfer-sm transition-colors ease-snap hover:bg-cyan'
        : 'inline-block cursor-pointer py-3 text-ui underline underline-offset-6 transition-colors hover:text-cyan'
    "
  >
    <slot />
  </component>
</template>
