<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink to="/" class="flex shrink-0 items-center gap-2" aria-label="Zieon Metering home">
    <img src="/brand/mark.svg" alt="" class="h-[26px] w-[26px]" width="26" height="26" />
    <span class="whitespace-nowrap text-[15px] font-semibold tracking-[0.06em] text-ink">
      ZIEON <span class="font-normal text-ink-3">METERING</span>
    </span>
  </RouterLink>
</template>
