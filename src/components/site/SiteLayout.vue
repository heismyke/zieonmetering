<script setup lang="ts">
import SiteHeader from "./SiteHeader.vue";
import SiteFooter from "./SiteFooter.vue";
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white">Skip to content</a>
    <SiteHeader />
    <!-- The header is 52px tall and fixed -->
    <main id="main" class="flex-1 pt-[52px]">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
