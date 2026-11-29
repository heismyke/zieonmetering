<script setup lang="ts">
import { computed } from "vue";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import { COMPANY } from "../data/company";

const props = defineProps<{ page: "privacy" | "terms" }>();
const UPDATED = "29 November 2026";

const docs = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["What we collect", "When you send an enquiry we receive the details you type into the form: your name, organisation, email, phone number, country and message. The website does not use advertising or tracking cookies."],
      ["How we use it", "We use your details only to reply to your enquiry and, if you ask, to follow up about products or partnerships. We do not sell or rent your information."],
      ["Who can see it", "Your enquiry is seen by the Zieon Metering team and, where needed to answer it, by other Zieon Energies companies. Service providers that host this website or deliver email may process it on our behalf."],
      ["How long we keep it", "We keep enquiries for as long as needed to respond and to keep a record of our conversation, and delete them when they are no longer needed."],
      ["Your rights", "You can ask to see, correct or delete the information you sent us, in line with the Nigeria Data Protection Act 2023. Use the contact form and we will respond."],
    ],
  },
  terms: {
    title: "Terms and Conditions",
    sections: [
      ["About this website", `This website is run by ${COMPANY.legalName}, a Zieon Energies company. By using it you agree to these terms.`],
      ["Products in development", "Products described on this website are in development. Images are illustrative concept renders or drawings, not photographs of finished products, and nothing on this site is an offer to sell."],
      ["Information on this site", "We work to keep information accurate, but it may change as products develop. Specifications are published only when official datasheets exist."],
      ["Intellectual property", "The Zieon and Zenerlink names, logos, text and images on this site belong to the Zieon Energies group. Please don't reuse them without permission."],
      ["Links to other sites", "Links to other websites, including Zenerlink, are provided for convenience. Those sites have their own terms."],
      ["Changes", "We may update these terms. The date below shows when they last changed."],
    ],
  },
} as const;
const doc = computed(() => docs[props.page]);
</script>

<template>
  <SiteLayout>
    <PageHero :title="doc.title" :lead="`Last updated ${UPDATED}`" :crumbs="[{ label: doc.title }]" />
    <article class="container max-w-3xl py-16 md:py-20">
      <section v-for="[h, t] in doc.sections" :key="h" class="mb-10">
        <h2 class="title-3">{{ h }}</h2>
        <p class="mt-3 text-ink-2">{{ t }}</p>
      </section>
    </article>
  </SiteLayout>
</template>
