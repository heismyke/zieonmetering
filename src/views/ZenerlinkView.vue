<script setup lang="ts">
import { ArrowRight, Check } from "lucide-vue-next";
import SiteLayout from "../components/site/SiteLayout.vue";
import { RouterLink } from "vue-router";
import ZenerlinkWordmark from "../components/ui/ZenerlinkWordmark.vue";
import ZenerlinkShowcase from "../components/ui/ZenerlinkShowcase.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon, { type IconName } from "../components/ui/Icon.vue";
import { ZENERLINK_URL } from "../data/company";

const groups: { icon: IconName; title: string; items: string[] }[] = [
  { icon: "Smartphone", title: "Consumer features", items: ["Buy units for any meter, any time", "Balance and usage at a glance", "Daily, weekly and monthly analytics", "Low-balance notifications", "Several meters in one account"] },
  { icon: "Building2", title: "Business features", items: ["Manage many meters and sites", "Consumption by building or tenant", "One wallet for the organisation", "Exportable statements"] },
  { icon: "Landmark", title: "Energy provider features", items: ["Provider dashboards", "Remote meter management", "Transformer and network health", "Customer and payment records"] },
];
</script>

<template>
  <SiteLayout>
    <section class="relative overflow-hidden bg-zener-black text-white">
      <div class="pointer-events-none absolute -right-48 -top-48 h-[640px] w-[640px] rounded-full bg-zener-gold/15 blur-[130px]" />
      <div class="container relative pb-28 pt-10 md:pt-14">
        <nav aria-label="Breadcrumb" class="text-[13px] text-white/50">
          <RouterLink to="/" class="hover:text-white">Home</RouterLink><span class="mx-2">/</span><span class="text-white">Zenerlink</span>
        </nav>
        <div class="mt-12 grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <ZenerlinkWordmark :size="24" />
            <h1 class="display mt-8 !text-white">The intelligent connection between people and energy</h1>
            <p class="mt-6 max-w-xl text-[19px] leading-[1.6] text-white/65">
              One platform that connects electricity meters with the people who use them and the providers who supply them.
            </p>
            <div class="mt-9 flex flex-wrap gap-3">
              <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="btn bg-zener-gold text-black hover:brightness-110">Buy electricity on Zenerlink <ArrowRight :size="17" /></a>
              <a href="#availability" class="btn-outline-light">Launch status</a>
            </div>
          </div>
          <ZenerlinkShowcase eager />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="label">Platform overview</p>
        <div>
          <p class="text-[22px] leading-[1.55] text-ink">
            Zenerlink brings metering, payments and energy data together. Customers already use it to buy electricity on the web and in the app.
            With Zieon smart meters, they will follow their usage too, and businesses and energy providers will manage meters, transformers and
            customers from a web dashboard.
          </p>
          <div class="mt-10 grid gap-px bg-ink-line sm:grid-cols-2">
            <div class="bg-white p-6">
              <Icon name="Smartphone" :size="26" class="text-ink" />
              <p class="mt-4 font-semibold text-ink">Mobile application</p>
              <p class="small mt-1">Purchases, balance, usage and notifications for every customer.</p>
            </div>
            <div class="bg-white p-6">
              <Icon name="LayoutDashboard" :size="26" class="text-ink" />
              <p class="mt-4 font-semibold text-ink">Energy management dashboard <span class="ml-1 text-[12px] font-medium text-ink-4">In development</span></p>
              <p class="small mt-1">Meters, assets, alerts and analytics for operators.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container grid gap-6 md:grid-cols-3">
        <div v-for="g in groups" :key="g.title" class="border-t-[3px] border-ink bg-white p-8">
          <Icon :name="g.icon" :size="28" class="text-ink" />
          <h2 class="title-3 mt-5">{{ g.title }}</h2>
          <ul class="mt-5 space-y-3">
            <li v-for="it in g.items" :key="it" class="flex gap-3 text-[15px] text-ink-2"><Check :size="18" class="mt-0.5 shrink-0 text-ink" />{{ it }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="label">Meter connectivity</p>
        <p class="text-[22px] leading-[1.55] text-ink">
          Zieon smart meters are designed to connect to Zenerlink directly: credit reaches the meter without a 20-digit token, and readings
          flow back to the app and dashboards. For other prepaid meters, Zenerlink delivers the DisCo token in seconds.
        </p>
      </div>
    </section>

    <section id="availability" class="scroll-mt-28 border-t border-ink-line bg-mist">
      <div class="container py-20">
        <h2 class="title-1 mt-4">Product availability</h2>
        <div class="mt-10 grid gap-px bg-ink-line md:grid-cols-2">
          <div class="bg-white p-8">
            <p class="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink"><span class="h-2 w-2 rounded-full bg-white" />Available now</p>
            <h3 class="title-3 mt-4">Electricity purchases for Nigerian prepaid meters</h3>
            <p class="small mt-2">Every DisCo, paid from the Zenerlink wallet or by bank transfer, with the token in about 25 seconds.</p>
            <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="link mt-6">Go to zenerlink.com <ArrowRight :size="16" /></a>
          </div>
          <div class="bg-white p-8">
            <p class="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-3"><span class="h-2 w-2 rounded-full bg-ink-4" />In development</p>
            <h3 class="title-3 mt-4">Monitoring, analytics and provider dashboards</h3>
            <p class="small mt-2">Real-time consumption, remote meter management and operator tools arrive with Zieon smart meters.</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand title="Bring Zenerlink to your network" text="Utilities, estates and mini-grid operators: talk to us about early access." />
  </SiteLayout>
</template>
