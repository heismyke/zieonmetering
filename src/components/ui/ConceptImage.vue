<script setup lang="ts">
// An image that may be an illustrative render. Concept renders carry a
// visible note, so nobody mistakes them for product photographs.
withDefaults(
  defineProps<{
    src: string;
    small?: string;
    alt: string;
    concept?: boolean;
    eager?: boolean;
    sizes?: string;
    imgClass?: string;
    noteClass?: string;
    width?: number;
    height?: number;
  }>(),
  { concept: true, sizes: "100vw", imgClass: "", noteClass: "" },
);
</script>

<template>
  <figure>
    <img
      :src="src"
      :srcset="small ? `${small} 960w, ${src} 1920w` : undefined"
      :sizes="small ? sizes : undefined"
      :alt="alt"
      :width="width"
      :height="height"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
      :class="['block h-auto w-full', imgClass]"
    />
    <figcaption v-if="concept" :class="['concept-note mt-3', noteClass]">Illustrative concept render. Not a product photograph.</figcaption>
  </figure>
</template>
