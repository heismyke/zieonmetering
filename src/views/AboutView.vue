<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageIntro from "../components/ui/PageIntro.vue";
import ConceptImage from "../components/ui/ConceptImage.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon, { type IconName } from "../components/ui/Icon.vue";
import { COMPANY } from "../data/company";

const values: { icon: IconName; title: string; text: string }[] = [
  { icon: "Eye", title: "Transparency", text: "Every unit measured, every charge explained." },
  { icon: "ShieldCheck", title: "Reliability", text: "Engineering for real conditions on African grids." },
  { icon: "Lightbulb", title: "Innovation", text: "Hardware and software designed together, not bolted on." },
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
    <PageIntro eyebrow="About us" title="Measuring energy the way it should be." :lead="COMPANY.description" />
    <section class="container">
      <ConceptImage
        v-reveal
        src="/images/concepts/meter-and-transformer.webp"
        small="/images/concepts/meter-and-transformer-960.webp"
        alt="Concept render of a Zieon smart meter and smart transformer"
        :width="1920"
        :height="1080"
        eager
        img-class="rounded-[32px]"
      />
    </section>

    <section class="section">
      <div class="container grid gap-12 md:grid-cols-2 md:gap-20">
        <div v-reveal>
          <p class="eyebrow">Mission</p>
          <p class="title-2 mt-4">To make electricity measurable, fair and easy to manage for every home and business in Africa.</p>
        </div>
        <div v-reveal="80">
          <p class="eyebrow">Vision</p>
          <p class="title-2 mt-4">An African grid where every meter, transformer and customer is connected and informed.</p>
        </div>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container">
        <h2 v-reveal class="title-1">What we value.</h2>
        <div class="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="v in values" :key="v.title" v-reveal>
            <Icon :name="v.icon" :size="30" class="text-green-ink" />
            <h3 class="title-3 mt-5">{{ v.title }}</h3>
            <p class="body-2 mt-2">{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 v-reveal class="title-1 max-w-3xl">Our approach to energy innovation.</h2>
        <ol class="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08]">
          <li v-for="(a, i) in approach" :key="a[0]" v-reveal class="grid gap-4 py-9 md:grid-cols-[80px_1fr_1.3fr] md:gap-10">
            <span class="text-[17px] font-semibold text-green-ink">0{{ i + 1 }}</span>
            <h3 class="title-3">{{ a[0] }}</h3>
            <p class="body-2 text-[17px]">{{ a[1] }}</p>
          </li>
        </ol>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container grid items-center gap-10 md:grid-cols-[1fr_1fr]">
        <div v-reveal>
          <p class="eyebrow">Zieon Energies</p>
          <h2 class="title-1 mt-3">Part of a bigger idea.</h2>
        </div>
        <div v-reveal="80">
          <p class="lead">
            Zieon Metering is a Zieon Energies company. Zieon Energies brings together the group's hardware and software: Zieon Metering builds
            the devices, and Zenerlink is the platform that connects them to people.
          </p>
          <a :href="COMPANY.parentUrl" class="link mt-6">Visit Zieon Energies ›</a>
        </div>
      </div>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
