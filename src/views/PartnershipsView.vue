<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageIntro from "../components/ui/PageIntro.vue";
import EnquiryForm from "../components/ui/EnquiryForm.vue";
import Icon, { type IconName } from "../components/ui/Icon.vue";

const partners: { icon: IconName; title: string; text: string }[] = [
  { icon: "HardHat", title: "Property developers", text: "Design metering into new estates and buildings from day one." },
  { icon: "Landmark", title: "Distribution companies", text: "Pilot smart meters and smart transformers on your network." },
  { icon: "Sun", title: "Solar installers", text: "Offer pay-as-you-go metering with every installation." },
  { icon: "Activity", title: "Mini-grid operators", text: "Manage customers and payments remotely, at scale." },
  { icon: "Cpu", title: "Hardware manufacturers", text: "Work with us on components, assembly and production." },
  { icon: "Truck", title: "Meter distributors", text: "Bring Zieon products to installers and customers." },
  { icon: "Network", title: "Technology partners", text: "Integrate payments, networks or analytics with Zenerlink." },
  { icon: "Building2", title: "Government and institutions", text: "Shape programmes for metering and energy access." },
];
</script>

<template>
  <SiteLayout>
    <PageIntro eyebrow="Partnerships" title="Partner With Us." lead="We're looking for organisations that want to modernise how electricity is measured and paid for, together." />
    <section class="container pb-24">
      <div class="grid gap-px overflow-hidden rounded-[28px] bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="p in partners" :key="p.title" class="bg-white p-7">
          <Icon :name="p.icon" :size="26" class="text-green-ink" />
          <h2 class="mt-5 text-[17px] font-semibold">{{ p.title }}</h2>
          <p class="body-2 mt-1.5">{{ p.text }}</p>
        </div>
      </div>
    </section>
    <section id="enquiry" class="section scroll-mt-16 bg-mist">
      <div class="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <h2 v-reveal class="title-1">Start a conversation.</h2>
          <p v-reveal="80" class="lead mt-5">Tell us about your organisation and what you'd like to build. Our partnerships team reads every enquiry.</p>
        </div>
        <div v-reveal class="rounded-[28px] bg-white p-7 md:p-10"><EnquiryForm kind="partnership" /></div>
      </div>
    </section>
  </SiteLayout>
</template>
