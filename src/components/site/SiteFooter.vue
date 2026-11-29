<script setup lang="ts">
import { RouterLink } from "vue-router";
import { footerNav } from "../../data/navigation";
import { COMPANY, ZENERLINK_URL } from "../../data/company";
</script>

<template>
  <footer class="bg-navy text-[14px] text-white/65">
    <div class="container py-16">
      <div class="grid gap-12 lg:grid-cols-[1.3fr_repeat(3,1fr)_1fr]">
        <div class="max-w-xs">
          <RouterLink to="/" class="flex items-center gap-2.5" aria-label="Zieon Metering home">
            <img src="/brand/mark-white.svg" alt="" class="h-9 w-9" width="36" height="36" />
            <span class="text-[17px] font-semibold tracking-[0.08em] text-white">ZIEON <span class="font-normal text-white/60">METERING</span></span>
          </RouterLink>
          <p class="mt-5 leading-relaxed">{{ COMPANY.description }}</p>
        </div>
        <nav v-for="(links, title) in footerNav" :key="title" :aria-label="`${title} links`">
          <p class="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white">{{ title }}</p>
          <ul class="space-y-2.5">
            <li v-for="l in links" :key="l.to"><RouterLink :to="l.to" class="hover:text-white">{{ l.label }}</RouterLink></li>
          </ul>
        </nav>
        <div>
          <p class="mb-4 text-[13px] font-semibold uppercase tracking-[0.12em] text-white">Contact</p>
          <ul class="space-y-2.5">
            <li v-if="COMPANY.email"><a :href="`mailto:${COMPANY.email}`" class="hover:text-white">{{ COMPANY.email }}</a></li>
            <li v-if="COMPANY.phone"><a :href="`tel:${COMPANY.phone.replace(/\s/g, '')}`" class="hover:text-white">{{ COMPANY.phone }}</a></li>
            <li v-if="COMPANY.address">{{ COMPANY.address }}</li>
            <li><RouterLink to="/contact" class="hover:text-white">Send an enquiry</RouterLink></li>
            <li><a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="hover:text-white">Zenerlink</a></li>
            <li v-for="s in COMPANY.socials" :key="s.url"><a :href="s.url" target="_blank" rel="noopener" class="hover:text-white">{{ s.label }}</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="border-t border-white/10">
      <div class="container flex flex-col gap-3 py-6 text-[13px] md:flex-row md:items-center md:justify-between">
        <p><span class="font-semibold text-white">Zieon Metering — A Zieon Energies Company.</span> Product images are illustrative concept renders.</p>
        <ul class="flex gap-6">
          <li><RouterLink to="/privacy" class="hover:text-white">Privacy Policy</RouterLink></li>
          <li><RouterLink to="/terms" class="hover:text-white">Terms and Conditions</RouterLink></li>
          <li><a :href="COMPANY.parentUrl" class="hover:text-white">Zieon Energies</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
