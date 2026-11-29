<script setup lang="ts">
import { RouterLink } from "vue-router";
withDefaults(defineProps<{ title?: string; text?: string }>(), {
  title: "Let's build Africa's smarter grid together.",
  text: "Talk to us about products, pilots and partnerships.",
});
</script>

<template>
  <section class="section border-t border-black/[0.06] text-center">
    <div class="container">
      <h2 v-reveal class="title-1 mx-auto max-w-3xl">{{ title }}</h2>
      <p v-reveal="80" class="lead mx-auto mt-5 max-w-xl">{{ text }}</p>
      <div v-reveal="140" class="mt-9 flex flex-wrap justify-center gap-4">
        <RouterLink to="/partnerships" class="btn-primary">Partner With Us</RouterLink>
        <RouterLink to="/contact" class="btn-ghost">Contact us</RouterLink>
      </div>
    </div>
  </section>
</template>
