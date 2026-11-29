<script setup lang="ts">
import type { ProductStatus } from "../../data/products";
defineProps<{ status: ProductStatus; light?: boolean }>();
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em]"
    :class="light ? 'border-white/25 text-white/80' : status === 'In development' ? 'border-green/40 text-green-ink' : 'border-ink-line text-ink-3'"
  >
    <span class="h-1.5 w-1.5 rounded-full" :class="status === 'In development' ? 'bg-green' : 'bg-ink-4'" />{{ status }}
  </span>
</template>
