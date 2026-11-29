<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ArrowUpRight } from "lucide-vue-next";
import { footerNav, primaryNav } from "../../data/navigation";
import { COMPANY, ZENERLINK_URL } from "../../data/company";
</script>

<template>
  <footer class="bg-ink text-white">
    <div class="px-5 pb-10 pt-24 sm:px-8 lg:px-12 lg:pt-32">
      <div class="grid gap-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p class="font-display text-[40px] font-light leading-[1.05] tracking-[-0.02em] sm:text-[56px] lg:text-[72px]">What's on your mind?</p>
          <p class="mt-5 max-w-md text-[16px] text-white/60">Products, pilots, partnerships or press. We read every message.</p>
          <div class="mt-9 flex flex-wrap gap-3">
            <RouterLink to="/contact" class="btn-white">Contact us</RouterLink>
            <RouterLink to="/partnerships" class="btn-outline-light">Partner with us</RouterLink>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-10 sm:grid-cols-3">
          <nav v-for="(links, title) in footerNav" :key="title" :aria-label="`${title} links`">
            <p class="mb-4 text-[12px] tracking-[0.12em] text-white/45">{{ String(title).toUpperCase() }}</p>
            <ul class="space-y-2.5 text-[14px] text-white/80">
              <li v-for="l in links" :key="l.to"><RouterLink :to="l.to" class="hover:text-white">{{ l.label }}</RouterLink></li>
            </ul>
          </nav>
        </div>
      </div>

      <div class="mt-24 flex flex-col gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-end lg:justify-between">
        <RouterLink to="/" class="flex items-center gap-4" aria-label="Zieon Metering home">
          <img src="/brand/mark-white.svg" alt="" class="h-12 w-12 lg:h-16 lg:w-16" width="64" height="64" />
          <span class="font-display text-[28px] tracking-[0.16em] lg:text-[40px]">ZIEON METERING</span>
        </RouterLink>
        <ul class="flex flex-wrap gap-x-8 gap-y-2 text-[12px] tracking-[0.08em] text-white/70">
          <li v-for="n in primaryNav" :key="n.to"><RouterLink :to="n.to" class="hover:text-white">{{ n.label.toUpperCase() }}</RouterLink></li>
          <li><a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="inline-flex items-center gap-1 hover:text-white">ZENERLINK.COM <ArrowUpRight :size="12" /></a></li>
        </ul>
      </div>
      <div class="mt-8 flex flex-col gap-2 text-[12px] text-white/45 md:flex-row md:justify-between">
        <p>Zieon Metering — A Zieon Energies Company. Product images are illustrative concept renders.</p>
        <p class="flex gap-6">
          <RouterLink to="/privacy" class="hover:text-white">Privacy Policy</RouterLink>
          <RouterLink to="/terms" class="hover:text-white">Terms and Conditions</RouterLink>
          <a v-if="COMPANY.email" :href="`mailto:${COMPANY.email}`" class="hover:text-white">{{ COMPANY.email }}</a>
        </p>
      </div>
    </div>
  </footer>
</template>
