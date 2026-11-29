<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageIntro from "../components/ui/PageIntro.vue";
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
    <PageIntro eyebrow="Contact us" title="Talk to Zieon Metering." lead="Questions about products, solutions or Zenerlink? Send us a message." />
    <section class="container grid gap-12 pb-28 lg:grid-cols-[1.5fr_1fr]">
      <div v-reveal class="tile p-7 md:p-10">
        <EnquiryForm :key="route.fullPath" kind="contact" :initial-product="product" :initial-topic="topic" />
      </div>
      <aside v-reveal="80" class="space-y-8">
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
          <p class="body-2 mt-3 text-[17px]">For help with a Zenerlink purchase, use Help & contact in the Zenerlink app or at zenerlink.com.</p>
        </div>
        <div>
          <h2 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Partnerships</h2>
          <p class="body-2 mt-3 text-[17px]">For pilots, distribution and integrations, use the <RouterLink to="/partnerships#enquiry" class="link text-[17px]">partnership enquiry</RouterLink>.</p>
        </div>
      </aside>
    </section>
  </SiteLayout>
</template>
