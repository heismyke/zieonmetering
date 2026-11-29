<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon, { type IconName } from "../components/ui/Icon.vue";
import { COMPANY } from "../data/company";

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "Eye", title: "Transparency", text: "Every unit measured, every charge explained to the customer." },
  { icon: "ShieldCheck", title: "Reliability", text: "Engineering for real conditions on African electricity networks." },
  { icon: "Lightbulb", title: "Innovation", text: "Hardware and software designed together from the start." },
  { icon: "Users", title: "Partnership", text: "Built with the utilities, developers and operators we serve." },
];
const approach = [
  ["Design hardware and software together", "Meters, transformers and Zenerlink share one data model, so every device is useful from the day it is installed."],
  ["Build for local conditions", "Unstable supply, prepaid habits and long distances shape every product decision."],
  ["Prove it with partners", "We pilot with property developers, operators and utilities before anything goes on sale."],
];
</script>

<template>
  <SiteLayout>
    <PageHero kicker="About us" title="Modernising how Africa measures energy" :lead="COMPANY.description" image="/images/concepts/meter-and-transformer" :crumbs="[{ label: 'About Us' }]" />

    <section class="section">
      <div class="container grid gap-px bg-ink-line md:grid-cols-2">
        <div class="bg-white py-4 md:pr-12">
          <p class="kicker">Our mission</p>
          <p class="title-2 mt-5">To make electricity measurable, fair and easy to manage for every home and business in Africa.</p>
        </div>
        <div class="bg-white py-4 md:pl-12">
          <p class="kicker">Our vision</p>
          <p class="title-2 mt-5">An African grid where every meter, transformer and customer is connected and informed.</p>
        </div>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container">
        <p class="kicker">Core values</p>
        <h2 class="title-1 mt-4">What guides our work</h2>
        <div class="mt-12 grid gap-px bg-ink-line sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="v in values" :key="v.title" class="bg-white p-8">
            <Icon :name="v.icon" :size="30" class="text-green-ink" />
            <h3 class="title-3 mt-6">{{ v.title }}</h3>
            <p class="small mt-2">{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <p class="kicker">Our approach</p>
        <h2 class="title-1 mt-4">Our approach to energy innovation</h2>
        <ol class="mt-12 border-t border-ink-line">
          <li v-for="(a, i) in approach" :key="a[0]" class="grid gap-4 border-b border-ink-line py-9 md:grid-cols-[100px_1fr_1.3fr] md:gap-10">
            <span class="text-[28px] font-semibold text-green-ink">0{{ i + 1 }}</span>
            <h3 class="title-3">{{ a[0] }}</h3>
            <p class="text-ink-3">{{ a[1] }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="bg-navy text-white">
      <div class="container grid gap-10 py-20 md:grid-cols-[1fr_1.4fr] md:gap-24">
        <div>
          <p class="kicker-light">Zieon Energies</p>
          <h2 class="title-1 mt-4 !text-white">Part of the Zieon Energies group</h2>
        </div>
        <div>
          <p class="text-[18px] leading-[1.6] text-white/75">
            Zieon Metering is a Zieon Energies company. The group brings together hardware and software for Africa's energy transition: Zieon
            Metering develops the devices, and Zenerlink is the platform that connects them to people and providers.
          </p>
          <a :href="COMPANY.parentUrl" class="link-light mt-7">Visit Zieon Energies</a>
        </div>
      </div>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
