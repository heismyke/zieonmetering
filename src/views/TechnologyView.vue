<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import EcosystemDiagram from "../components/ui/EcosystemDiagram.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon from "../components/ui/Icon.vue";
import { capabilities } from "../data/technology";

const layers = [
  ["Devices", "Smart meters, smart transformers and customer interface units measure energy and act on commands, such as crediting a meter or raising an alert."],
  ["Communication", "Low-power wireless links carry data from devices to gateways; gateways reach the cloud over cellular or fixed networks. Every link is encrypted and every device authenticated."],
  ["Platform", "The Zenerlink cloud stores readings, settles payments, manages devices and raises alerts, for customers through the app and for operators through dashboards."],
];
</script>

<template>
  <SiteLayout>
    <PageHero
      kicker="Technology"
      title="A smart metering architecture for Africa"
      lead="The proposed Zieon architecture connects devices in the field to one platform. It describes the direction of our development work; details will be confirmed product by product."
      image="/images/concepts/connected-estate"
      :crumbs="[{ label: 'Technology' }]"
    />
    <section class="section">
      <div class="container">
        <p class="kicker">Architecture</p>
        <h2 class="title-1 mt-4">Three layers, one system</h2>
        <div class="mt-12 grid gap-px bg-ink-line md:grid-cols-3">
          <div v-for="(l, i) in layers" :key="l[0]" class="bg-white p-8 md:p-10">
            <p class="text-[13px] font-semibold uppercase tracking-[0.14em] text-green-ink">Layer 0{{ i + 1 }}</p>
            <h3 class="title-2 mt-4">{{ l[0] }}</h3>
            <p class="mt-4 text-ink-3">{{ l[1] }}</p>
          </div>
        </div>
      </div>
    </section>
    <section class="section bg-mist">
      <div class="container">
        <p class="kicker">System flow</p>
        <h2 class="title-1 mt-4">How the pieces talk to each other</h2>
        <div class="mt-12 bg-white p-6 md:p-12"><EcosystemDiagram /></div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <p class="kicker">Capabilities</p>
        <h2 class="title-1 mt-4">Technologies in development</h2>
        <div class="mt-12 grid border-l border-t border-ink-line sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="(c, i) in capabilities" :key="c.title" class="border-b border-r border-ink-line p-8">
            <div class="flex items-center justify-between">
              <Icon :name="c.icon" :size="28" class="text-green-ink" />
              <span class="text-[13px] font-semibold text-ink-4">0{{ i + 1 }}</span>
            </div>
            <h3 class="mt-6 text-[17px] font-semibold">{{ c.title }}</h3>
            <p class="small mt-2">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand title="Building something that needs metering data?" text="We're open to technology partners and integrations." />
  </SiteLayout>
</template>
