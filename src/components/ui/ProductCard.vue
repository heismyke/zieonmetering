<script setup lang="ts">
import { RouterLink } from "vue-router";
import type { Product } from "../../data/products";
import ProductVisual from "./ProductVisual.vue";
import StatusBadge from "./StatusBadge.vue";

defineProps<{ product: Product }>();
</script>

<template>
  <article class="group flex flex-col">
    <RouterLink :to="`/products/${product.slug}`" class="block overflow-hidden rounded-[24px]" :aria-label="product.name">
      <div class="transition-transform duration-700 ease-out group-hover:scale-[1.02]">
        <ProductVisual :product="product" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      </div>
    </RouterLink>
    <div class="mt-5 flex flex-1 flex-col">
      <StatusBadge :status="product.status" />
      <h3 class="title-3 mt-2">{{ product.name }}</h3>
      <p class="body-2 mt-1.5">{{ product.short }}</p>
      <p class="mt-2 text-[13px] text-ink-4">For {{ product.applications.slice(0, 2).join(" and ").toLowerCase() }}</p>
      <div class="mt-4 flex gap-5">
        <RouterLink :to="`/products/${product.slug}`" class="link text-[15px]">Learn more ›</RouterLink>
      </div>
    </div>
  </article>
</template>
