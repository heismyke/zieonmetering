<script setup lang="ts">
// The top of an inner page: a navy band, optionally over a render.
import { RouterLink } from "vue-router";

defineProps<{
  kicker?: string;
  title: string;
  lead?: string;
  image?: string; // path without extension; -960.webp and .webp are used
  crumbs?: { label: string; to?: string }[];
}>();
</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white">
    <template v-if="image">
      <img :src="`${image}.webp`" :srcset="`${image}-960.webp 960w, ${image}.webp 1920w`" sizes="100vw" alt="" class="absolute inset-0 h-full w-full object-cover" fetchpriority="high" />
      <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,21,36,0.96)_0%,rgba(11,21,36,0.85)_45%,rgba(11,21,36,0.35)_100%)]" />
    </template>
    <div class="container relative py-16 md:py-24" :class="image ? 'md:py-28 lg:py-32' : ''">
      <nav v-if="crumbs?.length" aria-label="Breadcrumb" class="mb-8 text-[13px] text-white/60">
        <RouterLink to="/" class="hover:text-white">Home</RouterLink>
        <template v-for="c in crumbs" :key="c.label">
          <span class="mx-2">/</span>
          <RouterLink v-if="c.to" :to="c.to" class="hover:text-white">{{ c.label }}</RouterLink>
          <span v-else class="text-white">{{ c.label }}</span>
        </template>
      </nav>
      <p v-if="kicker" class="kicker-light">{{ kicker }}</p>
      <h1 class="display mt-5 max-w-4xl !text-white">{{ title }}</h1>
      <p v-if="lead" class="mt-6 max-w-2xl text-[18px] leading-[1.6] text-white/75 sm:text-[19px]">{{ lead }}</p>
      <slot />
      <p v-if="image" class="mt-10 text-[12px] text-white/45">Background: illustrative concept render.</p>
    </div>
  </section>
</template>
