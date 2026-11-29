<script setup lang="ts">
import SiteHeader from "./SiteHeader.vue";
import SiteFooter from "./SiteFooter.vue";
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:text-white">Skip to content</a>
    <SiteHeader />
    <!-- Fixed header: 64px on phones; 36px utility bar + 72px on desktop -->
    <main id="main" class="flex-1 pt-16 lg:pt-[108px]">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
