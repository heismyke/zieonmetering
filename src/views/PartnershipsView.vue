<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import EnquiryForm from "../components/ui/EnquiryForm.vue";
import Icon, { type IconName } from "../components/ui/Icon.vue";

const partners: { icon: IconName; title: string; text: string }[] = [
  { icon: "HardHat", title: "Property developers", text: "Design metering into new estates and buildings from day one." },
  { icon: "Landmark", title: "Electricity distribution companies", text: "Pilot smart meters and smart transformers on your network." },
  { icon: "Sun", title: "Solar installation companies", text: "Offer pay-as-you-go metering with every installation." },
  { icon: "Activity", title: "Mini-grid operators", text: "Manage customers and payments remotely, at scale." },
  { icon: "Cpu", title: "Hardware manufacturers", text: "Work with us on components, assembly and production." },
  { icon: "Truck", title: "Meter distributors", text: "Bring Zieon products to installers and customers." },
  { icon: "Network", title: "Technology partners", text: "Integrate payments, networks or analytics with Zenerlink." },
  { icon: "Building2", title: "Government and institutions", text: "Shape programmes for metering and energy access." },
];
</script>

<template>
  <SiteLayout>
    <PageHero
      kicker="Partnerships"
      title="Partner With Us"
      lead="We're looking for organisations that want to modernise how electricity is measured, managed and paid for."
      image="/images/concepts/connected-estate"
      :crumbs="[{ label: 'Partnerships' }]"
    />
    <section class="section">
      <div class="container">
        <p class="kicker">Who we work with</p>
        <h2 class="title-1 mt-4">Partnership categories</h2>
        <div class="mt-12 grid border-l border-t border-ink-line sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="p in partners" :key="p.title" class="border-b border-r border-ink-line p-8">
            <Icon :name="p.icon" :size="28" class="text-green-ink" />
            <h3 class="mt-6 text-[17px] font-semibold">{{ p.title }}</h3>
            <p class="small mt-2">{{ p.text }}</p>
          </div>
        </div>
      </div>
    </section>
    <section id="enquiry" class="section scroll-mt-28 bg-mist">
      <div class="container grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <p class="kicker">Business enquiry</p>
          <h2 class="title-1 mt-4">Start a conversation</h2>
          <p class="lead mt-5">Tell us about your organisation and what you'd like to build. Our partnerships team reads every enquiry.</p>
        </div>
        <div class="border-t-[3px] border-green bg-white p-8 md:p-10"><EnquiryForm kind="partnership" /></div>
      </div>
    </section>
  </SiteLayout>
</template>
