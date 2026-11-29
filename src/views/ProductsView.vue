<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageIntro from "../components/ui/PageIntro.vue";
import ProductCard from "../components/ui/ProductCard.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import { products } from "../data/products";
</script>

<template>
  <SiteLayout>
    <PageIntro
      eyebrow="Products"
      title="Hardware that measures, reports and connects."
      lead="Smart transformers, smart meters and the devices that link them to Zenerlink. Every product is in development; specifications will be published with official datasheets."
    />
    <section class="container pb-24">
      <div class="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard v-for="p in products" :key="p.slug" v-reveal :product="p" />
      </div>
      <p class="concept-note mt-12">Images are illustrative concept renders or drawings, not product photographs.</p>
    </section>
    <CtaBand title="Need metering for a project?" text="Tell us about your site and we'll share where each product is in development." />
  </SiteLayout>
</template>
