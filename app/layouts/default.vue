<template>
  <div>
    <a
      href="#main"
      class="sr-only bg-hazard px-4 py-3 text-ui text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >{{ $t('nav.skip') }}</a
    >
    <AppHeader />
    <slot />
  </div>
</template>
