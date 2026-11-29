<script setup lang="ts">
import SiteHeader from "./SiteHeader.vue";
import SiteFooter from "./SiteFooter.vue";

// overlay: the page starts with a full-bleed image under a clear header
defineProps<{ overlay?: boolean }>();
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white">Skip to content</a>
    <SiteHeader :overlay="overlay" />
    <main id="main" class="flex-1" :class="overlay ? '' : 'pt-[68px] lg:pt-[84px]'">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
