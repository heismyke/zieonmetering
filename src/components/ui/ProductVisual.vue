<script setup lang="ts">
// A product's picture: its render or photo, or, until one exists, a clean
// technical tile with the product's icon.
import type { Product } from "../../data/products";
import Icon from "./Icon.vue";

withDefaults(defineProps<{ product: Product; eager?: boolean; sizes?: string; ratio?: string }>(), {
  sizes: "(min-width: 1024px) 50vw, 100vw",
  ratio: "aspect-[4/3]",
});
</script>

<template>
  <div class="relative w-full overflow-hidden bg-mist" :class="ratio">
    <img
      v-if="product.image"
      :src="product.image.src"
      :srcset="product.image.small ? `${product.image.small} 960w, ${product.image.src} 1448w` : undefined"
      :sizes="sizes"
      :alt="product.image.alt"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
      width="1448"
      height="1086"
      class="h-full w-full object-cover"
    />
    <div v-else class="flex h-full w-full flex-col items-center justify-center gap-4 bg-[linear-gradient(135deg,#F4F6F8,#E9EDF1)]">
      <span class="grid h-20 w-20 place-items-center border border-ink-line bg-white text-navy">
        <Icon :name="product.icon" :size="34" :stroke="1.4" />
      </span>
      <span class="text-[12px] font-medium uppercase tracking-[0.12em] text-ink-4">Product image to follow</span>
    </div>
    <span v-if="product.image?.concept" class="absolute bottom-0 left-0 bg-white/85 px-2.5 py-1 text-[11px] text-ink-3">Concept render</span>
  </div>
</template>
