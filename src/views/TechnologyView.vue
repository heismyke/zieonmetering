<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageIntro from "../components/ui/PageIntro.vue";
import EcosystemDiagram from "../components/ui/EcosystemDiagram.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon from "../components/ui/Icon.vue";
import { capabilities } from "../data/technology";

const layers = [
  {
    name: "Devices",
    text: "Smart meters, smart transformers and customer interface units measure energy and act on commands such as crediting a meter or reporting an alert.",
  },
  {
    name: "Communication",
    text: "Low-power wireless links carry data from devices to gateways, and gateways reach the cloud over cellular or fixed networks. Every link is encrypted and every device authenticated.",
  },
  {
    name: "Platform",
    text: "The Zenerlink cloud stores readings, settles payments, manages devices and raises alerts, for customers through the app and for operators through dashboards.",
  },
];
</script>

<template>
  <SiteLayout>
    <PageIntro
      eyebrow="Technology"
      title="Three layers. One connected grid."
      lead="The proposed Zieon architecture connects devices in the field to a single platform. This is the direction of our development work; details will be confirmed product by product."
    />
    <section class="container pb-24">
      <div class="grid gap-6 md:grid-cols-3">
        <div v-for="(l, i) in layers" :key="l.name" v-reveal="i * 80" class="tile p-8">
          <p class="text-[13px] font-semibold text-green-ink">Layer {{ i + 1 }}</p>
          <h2 class="title-2 mt-3">{{ l.name }}</h2>
          <p class="body-2 mt-4 text-[17px]">{{ l.text }}</p>
        </div>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container">
        <h2 v-reveal class="title-1 mx-auto max-w-3xl text-center">How the pieces talk to each other.</h2>
        <div v-reveal class="mt-14"><EcosystemDiagram /></div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 v-reveal class="title-1">Capabilities in development.</h2>
        <div class="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="c in capabilities" :key="c.title" v-reveal>
            <Icon :name="c.icon" :size="28" class="text-green-ink" />
            <h3 class="mt-5 text-[19px] font-semibold tracking-[-0.015em]">{{ c.title }}</h3>
            <p class="body-2 mt-2">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>
    <CtaBand title="Building something that needs metering data?" text="We're open to technology partners and integrations." />
  </SiteLayout>
</template>
