<script setup lang="ts">
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'

// Vertical HUD tabs: a numbered list of triggers, the active one in hazard yellow, and a
// panel per item, all as tall as the tallest. Reka UI handles arrow keys, focus and ARIA. Lay out the list and panels
// with classes on the component (they land on the root), e.g. a two-column grid.
const { items, label } = defineProps<{
  items: { value: string; label: string }[]
  /** Accessible name of the tab list. */
  label: string
}>()

defineSlots<{ panel(props: { index: number }): unknown }>()

const number = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <TabsRoot :default-value="items[0]?.value" orientation="vertical">
    <TabsList :aria-label="label" class="border-t border-line">
      <TabsTrigger
        v-for="(item, i) in items"
        :key="item.value"
        :value="item.value"
        class="group flex h-22.5 w-full cursor-pointer items-center gap-6 border-b border-line px-4 text-left transition-colors ease-snap focus-visible:-outline-offset-4 data-[state=active]:bg-hazard data-[state=active]:text-ink"
      >
        <span class="w-8 font-mono text-label text-fg-subtle group-data-[state=active]:text-ink">{{
          number(i)
        }}</span>
        <span
          class="flex-1 font-display text-title font-bold text-fg-muted transition-colors group-hover:text-fg group-data-[state=active]:text-ink"
          >{{ item.label }}</span
        >
        <span
          aria-hidden="true"
          class="text-subtitle text-fg-subtle transition-colors group-hover:text-red group-data-[state=active]:text-ink"
          >→</span
        >
      </TabsTrigger>
    </TabsList>

    <!-- Every panel stays mounted in the same grid cell, so the block keeps the height of the
         tallest one and the page below does not move when the tab changes. -->
    <div class="grid">
      <TabsContent
        v-for="(item, i) in items"
        :key="item.value"
        :value="item.value"
        force-mount
        class="col-start-1 row-start-1 bg-panel p-8 chamfer-lg data-[state=inactive]:invisible"
      >
        <slot name="panel" :index="i" />
      </TabsContent>
    </div>
  </TabsRoot>
</template>
