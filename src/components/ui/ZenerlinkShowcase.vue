<script setup lang="ts">
// Zenerlink as it really is today: the live website and the app's screens,
// in Zenerlink's own black-and-gold brand.
defineProps<{ eager?: boolean }>();
</script>

<template>
  <div class="relative">
    <div class="overflow-hidden rounded-lg border border-white/10 bg-zener-black shadow-[0_40px_80px_rgba(0,0,0,0.5)]">
      <div class="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span class="h-2.5 w-2.5 rounded-full bg-white/20" /><span class="h-2.5 w-2.5 rounded-full bg-white/20" /><span class="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span class="mx-auto rounded bg-white/5 px-10 py-0.5 text-[11px] text-white/50">zenerlink.com</span>
      </div>
      <img
        src="/images/zenerlink/zenerlink-web.webp"
        srcset="/images/zenerlink/zenerlink-web-960.webp 960w, /images/zenerlink/zenerlink-web.webp 1440w"
        sizes="(min-width: 1024px) 60vw, 100vw"
        alt="The Zenerlink website: buy electricity for any prepaid meter on any Nigerian DisCo"
        width="1440"
        height="900"
        :loading="eager ? 'eager' : 'lazy'"
        class="block w-full"
      />
    </div>
    <div class="pointer-events-none absolute -bottom-10 right-2 hidden gap-3 sm:flex md:-right-6 md:gap-4">
      <img src="/images/zenerlink/phone-buy.webp" alt="Buying electricity in the Zenerlink app" width="585" height="1266" loading="lazy" class="w-[120px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] md:w-[150px] lg:w-[170px]" />
      <img src="/images/zenerlink/phone-token.webp" alt="A token delivered in the Zenerlink app" width="585" height="1266" loading="lazy" class="mt-10 w-[120px] drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)] md:w-[150px] lg:w-[170px]" />
    </div>
  </div>
</template>
