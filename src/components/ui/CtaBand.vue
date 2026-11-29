<script setup lang="ts">
import { RouterLink } from "vue-router";
withDefaults(defineProps<{ title?: string; text?: string }>(), {
  title: "Let's build Africa's smarter grid together.",
  text: "Talk to us about products, pilots and partnerships.",
});
</script>

<template>
  <section class="bg-navy-2 text-white">
    <div class="container flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
      <div class="max-w-2xl">
        <h2 class="title-1 !text-white">{{ title }}</h2>
        <p class="mt-4 text-[18px] text-white/70">{{ text }}</p>
      </div>
      <div class="flex flex-wrap gap-3">
        <RouterLink to="/partnerships" class="btn-primary">Partner With Us</RouterLink>
        <RouterLink to="/contact" class="btn-outline-light">Contact Us</RouterLink>
      </div>
    </div>
  </section>
</template>
