<script setup lang="ts">
import type { ProductStatus } from "../../data/products";
defineProps<{ status: ProductStatus }>();
</script>

<template>
  <span class="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-3">
    <span class="h-1.5 w-1.5 rounded-full" :class="status === 'In development' ? 'bg-green' : 'bg-ink-4'" />
    {{ status }}
  </span>
</template>
