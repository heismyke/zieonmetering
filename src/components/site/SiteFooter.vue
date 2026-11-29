<script setup lang="ts">
import { RouterLink } from "vue-router";
import BrandLogo from "./BrandLogo.vue";
import { footerNav } from "../../data/navigation";
import { COMPANY } from "../../data/company";
</script>

<template>
  <footer class="bg-mist text-[12px] leading-[1.5] text-ink-3">
    <div class="container pb-10 pt-14">
      <div class="grid gap-10 border-b border-ink-line/70 pb-10 md:grid-cols-[1.4fr_repeat(3,1fr)_1fr]">
        <div class="max-w-xs">
          <BrandLogo />
          <p class="mt-4">{{ COMPANY.description }}</p>
        </div>
        <nav v-for="(links, title) in footerNav" :key="title" :aria-label="`${title} links`">
          <p class="mb-3 font-semibold text-ink">{{ title }}</p>
          <ul class="space-y-2">
            <li v-for="l in links" :key="l.to"><RouterLink :to="l.to" class="hover:text-ink hover:underline">{{ l.label }}</RouterLink></li>
          </ul>
        </nav>
        <div>
          <p class="mb-3 font-semibold text-ink">Contact</p>
          <ul class="space-y-2">
            <li v-if="COMPANY.email"><a :href="`mailto:${COMPANY.email}`" class="hover:text-ink hover:underline">{{ COMPANY.email }}</a></li>
            <li v-if="COMPANY.phone"><a :href="`tel:${COMPANY.phone.replace(/\s/g, '')}`" class="hover:text-ink hover:underline">{{ COMPANY.phone }}</a></li>
            <li v-if="COMPANY.address">{{ COMPANY.address }}</li>
            <li><RouterLink to="/contact" class="hover:text-ink hover:underline">Send an enquiry</RouterLink></li>
            <li v-for="s in COMPANY.socials" :key="s.url"><a :href="s.url" target="_blank" rel="noopener" class="hover:text-ink hover:underline">{{ s.label }}</a></li>
          </ul>
        </div>
      </div>
      <div class="flex flex-col gap-3 pt-6 md:flex-row md:items-center md:justify-between">
        <p>
          <span class="font-semibold text-ink-2">Zieon Metering — A Zieon Energies Company.</span>
          Product images are illustrative concept renders.
        </p>
        <ul class="flex gap-5">
          <li><RouterLink to="/privacy" class="hover:text-ink hover:underline">Privacy Policy</RouterLink></li>
          <li><RouterLink to="/terms" class="hover:text-ink hover:underline">Terms and Conditions</RouterLink></li>
          <li><a :href="COMPANY.parentUrl" class="hover:text-ink hover:underline">Zieon Energies</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
