<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ArrowRight } from "lucide-vue-next";
import type { Product } from "../../data/products";
import ProductVisual from "./ProductVisual.vue";
import StatusBadge from "./StatusBadge.vue";

defineProps<{ product: Product }>();
</script>

<template>
  <RouterLink :to="`/products/${product.slug}`" class="group flex flex-col border border-ink-line bg-white transition-shadow hover:shadow-[0_16px_40px_rgba(10,10,10,0.10)]">
    <ProductVisual :product="product" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
    <div class="flex flex-1 flex-col border-t border-ink-line p-6">
      <StatusBadge :status="product.status" class="self-start" />
      <h3 class="title-3 mt-4 group-hover:underline group-hover:underline-offset-4">{{ product.name }}</h3>
      <p class="small mt-2 flex-1">{{ product.short }}</p>
      <p class="mt-4 text-[13px] text-ink-4">{{ product.applications.slice(0, 3).join(" · ") }}</p>
      <span class="link mt-5">Learn more <ArrowRight :size="16" class="transition-transform group-hover:translate-x-0.5" /></span>
    </div>
  </RouterLink>
</template>
