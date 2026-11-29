<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import EnquiryForm from "../components/ui/EnquiryForm.vue";
import { COMPANY } from "../data/company";
import { findProduct } from "../data/products";

// Product pages link here as /contact?product=<slug>&topic=info|quote
const route = useRoute();
const q = (v: unknown) => (typeof v === "string" ? v : "");
const product = computed(() => (findProduct(q(route.query.product)) ? q(route.query.product) : ""));
const topic = computed(() => ({ quote: "Request a quotation", info: "Product information" })[q(route.query.topic)] ?? (product.value ? "Product information" : ""));
const hasDetails = !!(COMPANY.email || COMPANY.phone || COMPANY.address);
</script>

<template>
  <SiteLayout>
    <PageHero kicker="Contact us" title="Contact Zieon Metering" lead="Questions about products, solutions, partnerships or Zenerlink? Send us an enquiry." :crumbs="[{ label: 'Contact Us' }]" />
    <section class="container grid gap-12 py-20 lg:grid-cols-[1.5fr_1fr]">
      <div class="border-t-[3px] border-green bg-mist p-7 md:p-10">
        <EnquiryForm :key="route.fullPath" kind="contact" :initial-product="product" :initial-topic="topic" />
      </div>
      <aside class="space-y-10">
        <div v-if="hasDetails">
          <h2 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Contact details</h2>
          <ul class="mt-4 space-y-2 text-[17px]">
            <li v-if="COMPANY.email"><a :href="`mailto:${COMPANY.email}`" class="link">{{ COMPANY.email }}</a></li>
            <li v-if="COMPANY.phone"><a :href="`tel:${COMPANY.phone.replace(/\s/g, '')}`" class="link">{{ COMPANY.phone }}</a></li>
            <li v-if="COMPANY.address" class="text-ink-2">{{ COMPANY.address }}</li>
          </ul>
        </div>
        <div>
          <h2 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Buying electricity?</h2>
          <p class="mt-3 text-ink-3">For help with a Zenerlink purchase, use Help & contact in the Zenerlink app or at zenerlink.com.</p>
        </div>
        <div>
          <h2 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Partnerships</h2>
          <p class="mt-3 text-ink-3">For pilots, distribution and integrations, use the <RouterLink to="/partnerships#enquiry" class="font-semibold text-green-ink hover:text-navy">partnership enquiry</RouterLink>.</p>
        </div>
      </aside>
    </section>
  </SiteLayout>
</template>
