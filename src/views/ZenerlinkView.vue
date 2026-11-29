<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import DashboardMockup from "../components/ui/DashboardMockup.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon, { type IconName } from "../components/ui/Icon.vue";
import { ZENERLINK_URL } from "../data/company";

const phones = [
  ["phone-buy", "Buying electricity in the Zenerlink app"],
  ["phone-home", "The Zenerlink app home screen with a wallet and a saved meter"],
  ["phone-progress", "Live progress while the DisCo issues the token"],
  ["phone-token", "A token delivered, with units and a receipt"],
];
const groups: { icon: IconName; title: string; items: string[] }[] = [
  {
    icon: "Smartphone",
    title: "For consumers",
    items: ["Buy units for any meter, any time", "See your balance and usage", "Daily, weekly and monthly analytics", "Low-balance notifications", "All your meters in one place"],
  },
  {
    icon: "Building2",
    title: "For businesses",
    items: ["Manage many meters and sites", "Consumption by building or tenant", "One wallet for the whole organisation", "Exportable statements"],
  },
  {
    icon: "Landmark",
    title: "For energy providers",
    items: ["Provider dashboards", "Remote meter management", "Transformer and network health", "Customer and payment records"],
  },
];
</script>

<template>
  <SiteLayout>
    <section class="overflow-hidden pt-16 text-center md:pt-24">
      <div class="container">
        <p v-reveal class="eyebrow">Zenerlink</p>
        <h1 v-reveal="60" class="h-hero mx-auto mt-4 max-w-5xl">The intelligent connection between people and energy.</h1>
        <p v-reveal="120" class="lead mx-auto mt-6 max-w-2xl">
          One platform that connects electricity meters with the people who use them and the providers who supply them.
        </p>
        <div v-reveal="180" class="mt-9 flex flex-wrap justify-center gap-4">
          <a :href="ZENERLINK_URL" class="btn-primary" target="_blank" rel="noopener">Buy electricity on Zenerlink</a>
          <a href="#availability" class="btn-ghost">What's available</a>
        </div>
      </div>
      <div class="mt-16 flex justify-center gap-4 px-4 md:mt-20 md:gap-8">
        <img
          v-for="([file, alt], i) in phones"
          :key="file"
          v-reveal="i * 80"
          :src="`/images/zenerlink/${file}.webp`"
          :alt="alt"
          width="585"
          height="1266"
          :loading="i < 2 ? 'eager' : 'lazy'"
          class="w-[42%] max-w-[260px] drop-shadow-[0_24px_40px_rgba(0,0,0,0.22)] sm:w-[23%]"
          :class="[i > 1 ? 'hidden sm:block' : '', i % 2 ? 'sm:translate-y-12' : '']"
        />
      </div>
      <p class="concept-note mt-16">App screens shown with sample data.</p>
    </section>

    <section class="section">
      <div class="container grid items-center gap-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p v-reveal class="eyebrow">Energy management dashboard</p>
          <h2 v-reveal="60" class="title-1 mt-3">Every meter. One view.</h2>
          <p v-reveal="100" class="lead mt-5">
            Operators and property managers will see meters, transformers, customers and payments together, with alerts when something needs
            attention.
          </p>
        </div>
        <div v-reveal><DashboardMockup /></div>
      </div>
      <p class="concept-note container mt-6 text-right">Conceptual interface with sample data.</p>
    </section>

    <section class="section bg-mist">
      <div class="container grid gap-6 md:grid-cols-3">
        <div v-for="g in groups" :key="g.title" v-reveal class="rounded-[28px] bg-white p-8">
          <Icon :name="g.icon" :size="30" class="text-green-ink" />
          <h2 class="title-3 mt-5">{{ g.title }}</h2>
          <ul class="mt-5 space-y-3">
            <li v-for="it in g.items" :key="it" class="flex gap-3 text-[15px] text-ink-2"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />{{ it }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid gap-12 md:grid-cols-2 md:gap-20">
        <div v-reveal>
          <p class="eyebrow">Meter connectivity</p>
          <h2 class="title-1 mt-3">Built for Zieon meters.</h2>
        </div>
        <p v-reveal="80" class="lead">
          Zieon smart meters are designed to talk to Zenerlink directly: credit reaches the meter without a 20-digit token, and readings come
          back for the app and dashboards. For other prepaid meters, Zenerlink delivers the DisCo token instantly.
        </p>
      </div>
    </section>

    <section id="availability" class="section scroll-mt-16 bg-mist">
      <div class="container">
        <h2 v-reveal class="title-1">Availability.</h2>
        <div class="mt-10 grid gap-6 md:grid-cols-2">
          <div v-reveal class="rounded-[28px] bg-white p-8">
            <p class="inline-flex items-center gap-2 text-[13px] font-semibold text-green-ink"><span class="h-2 w-2 rounded-full bg-green" />Available now</p>
            <h3 class="title-3 mt-4">Buy electricity for any Nigerian prepaid meter</h3>
            <p class="body-2 mt-2">Every DisCo, paid from the wallet or by bank transfer, with the token in about 25 seconds.</p>
            <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="link mt-5 text-[15px]">zenerlink.com ›</a>
          </div>
          <div v-reveal="80" class="rounded-[28px] bg-white p-8">
            <p class="inline-flex items-center gap-2 text-[13px] font-semibold text-ink-3"><span class="h-2 w-2 rounded-full bg-ink-4" />In development</p>
            <h3 class="title-3 mt-4">Monitoring, analytics and provider dashboards</h3>
            <p class="body-2 mt-2">Real-time consumption, remote meter management and operator tools arrive with Zieon smart meters.</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand title="Bring Zenerlink to your network." text="Utilities, estates and mini-grid operators: talk to us about early access." />
  </SiteLayout>
</template>
