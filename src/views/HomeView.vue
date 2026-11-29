<script setup lang="ts">
// The homepage: a few full-screen statements, each carried by one image.
// The detail lives on the inner pages.
import SiteLayout from "../components/site/SiteLayout.vue";
import Statement from "../components/ui/Statement.vue";
import ZenerlinkWordmark from "../components/ui/ZenerlinkWordmark.vue";
import ZenerlinkShowcase from "../components/ui/ZenerlinkShowcase.vue";
import { RouterLink } from "vue-router";
import { ArrowUpRight } from "lucide-vue-next";
import { ZENERLINK_URL } from "../data/company";
</script>

<template>
  <SiteLayout overlay>
    <Statement
      image="/images/concepts/meter-and-transformer"
      title="Intelligent metering. Smarter energy."
      text="Smart meters and smart transformers for homes, businesses and energy providers across Africa."
      :action="{ label: 'Explore our solutions', to: '/solutions' }"
      alt="Concept render of a Zieon smart meter and smart transformer with a connected city behind"
      position="62% 50%"
      grayscale
      eager
    />

    <Statement
      image="/images/concepts/smart-transformer"
      title="The transformer that reports its own health"
      text="Smart Transformers measure load, temperature and supply quality, so problems are seen before they become outages."
      :action="{ label: 'Explore Smart Transformers', to: '/products/smart-transformers' }"
      alt="Concept render of a Zieon smart distribution transformer"
      tone="light"
      position="50% 50%"
    />

    <Statement
      image="/images/concepts/smart-meter"
      title="Metering that connects every home"
      text="Single-phase, three-phase, prepaid and mini-grid meters that talk to Zenerlink, in development."
      :action="{ label: 'Explore all products', to: '/products' }"
      alt="Concept render of a white Zieon smart electricity meter"
      tone="light"
      position="50% 50%"
    />

    <!-- Zenerlink, in its own brand -->
    <section class="relative overflow-hidden bg-zener-black text-white">
      <div class="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] rounded-full bg-zener-gold/15 blur-[130px]" />
      <div class="relative grid min-h-[min(100svh,1000px)] items-center gap-14 px-5 py-28 sm:px-8 lg:grid-cols-[0.9fr_1.4fr] lg:px-12">
        <div>
          <ZenerlinkWordmark :size="22" />
          <h2 class="mt-10 font-display text-[32px] font-normal uppercase leading-[1.08] !text-white sm:text-[40px]">Power in seconds, from any phone</h2>
          <p class="mt-4 max-w-md text-[17px] text-white/70">
            Zenerlink sells prepaid electricity for every Nigerian DisCo today. Next, it connects to Zieon meters for live usage and remote control.
          </p>
          <div class="mt-9 flex flex-wrap gap-3">
            <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="inline-flex items-center gap-6 rounded-lg bg-zener-gold px-5 py-3 text-[15px] font-medium text-black hover:brightness-110">Buy electricity <ArrowUpRight :size="17" :stroke-width="1.5" /></a>
            <RouterLink to="/zenerlink" class="inline-flex items-center gap-6 rounded-lg border border-white/60 px-5 py-3 text-[15px] font-medium hover:bg-white hover:text-ink">About Zenerlink <ArrowUpRight :size="17" :stroke-width="1.5" /></RouterLink>
          </div>
        </div>
        <div class="pb-10"><ZenerlinkShowcase /></div>
      </div>
    </section>

    <Statement
      image="/images/concepts/connected-estate"
      title="Powering Africa's intelligent energy future"
      text="We work with developers, utilities, mini-grid operators and manufacturers to bring connected metering to more of the grid."
      :action="{ label: 'Partner with us', to: '/partnerships' }"
      alt="Concept render of a connected African estate at dusk"
      grayscale
    />
  </SiteLayout>
</template>
