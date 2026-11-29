<script setup lang="ts">
// The top of an inner page: a quiet eyebrow, one big line and a lead.
defineProps<{ eyebrow?: string; title: string; lead?: string; left?: boolean }>();
</script>

<template>
  <section class="container pb-14 pt-20 md:pb-20 md:pt-28" :class="left ? '' : 'text-center'">
    <p v-if="eyebrow" v-reveal class="eyebrow">{{ eyebrow }}</p>
    <h1 v-reveal="60" class="h-hero mt-4" :class="left ? 'max-w-4xl' : 'mx-auto max-w-5xl'">{{ title }}</h1>
    <p v-if="lead" v-reveal="120" class="lead mt-6" :class="left ? 'max-w-2xl' : 'mx-auto max-w-2xl'">{{ lead }}</p>
    <slot />
  </section>
</template>
