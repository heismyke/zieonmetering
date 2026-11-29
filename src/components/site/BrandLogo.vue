<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink to="/" class="flex shrink-0 items-center gap-2.5" aria-label="Zieon Metering home">
    <img src="/brand/mark.svg" alt="" class="h-8 w-8 lg:h-9 lg:w-9" width="36" height="36" />
    <span class="flex flex-col leading-none">
      <span class="text-[17px] font-bold tracking-[0.1em] text-navy lg:text-[18px]">ZIEON</span>
      <span class="mt-1 text-[10px] font-semibold tracking-[0.32em] text-ink-3">METERING</span>
    </span>
  </RouterLink>
</template>
