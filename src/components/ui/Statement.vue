<script setup lang="ts">
// One full-screen statement: an image that fills the screen, a short
// uppercase headline, one line, and one action.
import { RouterLink } from "vue-router";
import { ArrowUpRight } from "lucide-vue-next";

withDefaults(
  defineProps<{
    image: string; // path without extension: .webp and -960.webp are used
    title: string;
    text: string;
    action: { label: string; to: string; external?: boolean };
    tone?: "light" | "dark"; // light = dark text on a pale image
    position?: string; // object-position for the image
    grayscale?: boolean;
    eager?: boolean;
    alt?: string;
    note?: string;
  }>(),
  { tone: "dark", position: "50% 50%", alt: "", note: "Illustrative concept render" },
);
</script>

<template>
  <section class="relative flex h-[100svh] min-h-[620px] max-h-[1100px] overflow-hidden" :class="tone === 'light' ? 'bg-[#DCDFE6] text-ink' : 'bg-ink text-white'">
    <!-- Dark: the image fills the screen. Light: a studio render fitted above the text, edges faded into the matching grey. -->
    <img
      :src="`${image}.webp`"
      :srcset="`${image}-960.webp 960w, ${image}.webp 1920w`"
      sizes="100vw"
      :alt="alt"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      class="absolute"
      :class="[
        tone === 'light'
          ? 'inset-x-0 bottom-[30%] top-[76px] h-[calc(70%-76px)] w-full object-contain [mask-image:radial-gradient(closest-side,#000_78%,transparent)] md:bottom-[24%] md:h-[calc(76%-76px)]'
          : 'inset-0 h-full w-full object-cover',
        grayscale ? 'grayscale' : '',
      ]"
      :style="{ objectPosition: position }"
    />
    <div v-if="tone === 'dark'" class="absolute inset-0 bg-[linear-gradient(0deg,rgba(0,0,0,0.72)_0%,rgba(0,0,0,0.15)_45%,rgba(0,0,0,0.25)_100%)]" />
    <div class="relative mt-auto flex w-full flex-col gap-8 px-5 pb-10 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12 lg:pb-12">
      <div class="max-w-xl">
        <h2 class="font-display text-[32px] font-normal uppercase leading-[1.08] tracking-[-0.01em] sm:text-[40px]" :class="tone === 'light' ? 'text-ink' : '!text-white'">{{ title }}</h2>
        <p class="mt-4 text-[17px] leading-[1.5]" :class="tone === 'light' ? 'text-ink-2' : 'text-white/85'">{{ text }}</p>
      </div>
      <div class="flex flex-col items-start gap-3 md:items-end">
        <a
          v-if="action.external"
          :href="action.to"
          target="_blank"
          rel="noopener"
          class="inline-flex items-center gap-6 rounded-lg border px-5 py-3 text-[15px] font-medium transition-colors"
          :class="tone === 'light' ? 'border-ink/60 hover:bg-ink hover:text-white' : 'border-white/70 hover:bg-white hover:text-ink'"
        >{{ action.label }} <ArrowUpRight :size="17" :stroke-width="1.5" /></a>
        <RouterLink
          v-else
          :to="action.to"
          class="inline-flex items-center gap-6 rounded-lg border px-5 py-3 text-[15px] font-medium transition-colors"
          :class="tone === 'light' ? 'border-ink/60 hover:bg-ink hover:text-white' : 'border-white/70 hover:bg-white hover:text-ink'"
        >{{ action.label }} <ArrowUpRight :size="17" :stroke-width="1.5" /></RouterLink>
        <p v-if="note" class="text-[11px]" :class="tone === 'light' ? 'text-ink-3' : 'text-white/50'">{{ note }}</p>
      </div>
    </div>
  </section>
</template>
