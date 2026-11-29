<script setup lang="ts">
import { ArrowRight, Check } from "lucide-vue-next";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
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
    <PageHero
      kicker="Zenerlink"
      title="The intelligent connection between people and energy"
      lead="One platform that connects electricity meters with the people who use them and the providers who supply them."
      :crumbs="[{ label: 'Zenerlink' }]"
    >
      <div class="mt-9 flex flex-wrap gap-3">
        <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="btn-primary">Buy electricity on Zenerlink <ArrowRight :size="17" /></a>
        <a href="#availability" class="btn-outline-light">Launch status</a>
      </div>
    </PageHero>

    <section class="bg-navy pb-20">
      <figure class="container">
        <img
          src="/images/concepts/zenerlink-platform.webp"
          srcset="/images/concepts/zenerlink-platform-960.webp 960w, /images/concepts/zenerlink-platform.webp 1672w"
          sizes="100vw"
          alt="Concept render of the Zenerlink mobile app and web dashboard showing usage, prepaid balance, meter status and assets"
          width="1672"
          height="941"
          class="w-full"
        />
        <figcaption class="mt-3 text-[12px] text-white/45">Conceptual interface. Figures are sample data.</figcaption>
      </figure>
    </section>

    <section class="section">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker">Platform overview</p>
        <div>
          <p class="text-[22px] leading-[1.55] text-ink">
            Zenerlink brings metering, payments and energy data together. Customers use the mobile app to buy units and follow their usage;
            businesses and energy providers use the web dashboard to manage meters, transformers and customers.
          </p>
          <div class="mt-10 grid gap-px bg-ink-line sm:grid-cols-2">
            <div class="bg-white p-6">
              <Icon name="Smartphone" :size="26" class="text-green-ink" />
              <p class="mt-4 font-semibold text-ink">Mobile application</p>
              <p class="small mt-1">Purchases, balance, usage and notifications for every customer.</p>
            </div>
            <div class="bg-white p-6">
              <Icon name="LayoutDashboard" :size="26" class="text-green-ink" />
              <p class="mt-4 font-semibold text-ink">Energy management dashboard</p>
              <p class="small mt-1">Meters, assets, alerts and analytics for operators.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container grid gap-6 md:grid-cols-3">
        <div v-for="g in groups" :key="g.title" class="border-t-[3px] border-green bg-white p-8">
          <Icon :name="g.icon" :size="28" class="text-green-ink" />
          <h2 class="title-3 mt-5">{{ g.title }}</h2>
          <ul class="mt-5 space-y-3">
            <li v-for="it in g.items" :key="it" class="flex gap-3 text-[15px] text-ink-2"><Check :size="18" class="mt-0.5 shrink-0 text-green-ink" />{{ it }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker">Meter connectivity</p>
        <p class="text-[22px] leading-[1.55] text-ink">
          Zieon smart meters are designed to connect to Zenerlink directly: credit reaches the meter without a 20-digit token, and readings
          flow back to the app and dashboards. For other prepaid meters, Zenerlink delivers the DisCo token in seconds.
        </p>
      </div>
    </section>

    <section id="availability" class="scroll-mt-28 border-t border-ink-line bg-mist">
      <div class="container py-20">
        <p class="kicker">Launch status</p>
        <h2 class="title-1 mt-4">Product availability</h2>
        <div class="mt-10 grid gap-px bg-ink-line md:grid-cols-2">
          <div class="bg-white p-8">
            <p class="inline-flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-green-ink"><span class="h-2 w-2 rounded-full bg-green" />Available now</p>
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
