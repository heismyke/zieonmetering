<script setup lang="ts">
// A section's kicker, heading and optional lead, with an optional link on the right.
import { RouterLink } from "vue-router";
import { ArrowRight } from "lucide-vue-next";
defineProps<{ kicker?: string; title: string; lead?: string; link?: { label: string; to: string }; light?: boolean }>();
</script>

<template>
  <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
    <div class="max-w-3xl">
      <p v-if="kicker" :class="light ? 'kicker-light' : 'kicker'">{{ kicker }}</p>
      <h2 class="title-1 mt-4" :class="light ? '!text-white' : ''">{{ title }}</h2>
      <p v-if="lead" class="mt-4 text-[18px] leading-[1.6]" :class="light ? 'text-white/70' : 'text-ink-3'">{{ lead }}</p>
    </div>
    <RouterLink v-if="link" :to="link.to" :class="light ? 'link-light' : 'link'" class="shrink-0">{{ link.label }} <ArrowRight :size="16" /></RouterLink>
  </div>
</template>
