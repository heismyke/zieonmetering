<script setup lang="ts">
// A product's picture: its render or photo when there is one, otherwise the
// drawn illustration. Both sit on the same quiet grey tile.
import type { Product } from "../../data/products";
import ProductArt from "./ProductArt.vue";

withDefaults(defineProps<{ product: Product; eager?: boolean; sizes?: string; large?: boolean }>(), { sizes: "(min-width: 1024px) 50vw, 100vw" });
</script>

<template>
  <div class="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-mist" :class="large ? 'rounded-[32px]' : 'rounded-[24px]'">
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
      class="h-full w-full object-cover mix-blend-multiply"
    />
    <div v-else-if="product.art" class="h-[78%] w-[78%]"><ProductArt :kind="product.art" /></div>
    <span
      v-if="!product.image || product.image.concept"
      class="absolute bottom-3 right-4 text-[11px] text-ink-4"
    >{{ product.image ? "Concept render" : "Illustration" }}</span>
  </div>
</template>
