<script setup lang="ts">
// ZENERL⚡NK: the bolt mark stands in for the I, as on zenerlink.com.
withDefaults(defineProps<{ size?: number }>(), { size: 20 });
</script>

<template>
  <span class="inline-flex items-center font-bold tracking-[0.3em] text-white" :style="{ fontSize: `${size}px` }" aria-label="Zenerlink">
    <span aria-hidden="true">ZENERL</span>
    <img src="/brand/zenerlink-bolt-white.svg" alt="" aria-hidden="true" class="mr-[0.3em]" :style="{ height: '1.05em', width: '0.68em' }" />
    <span aria-hidden="true">NK</span>
  </span>
</template>
