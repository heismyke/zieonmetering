<script setup lang="ts">
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import ProductCard from "../components/ui/ProductCard.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import { products } from "../data/products";
</script>

<template>
  <SiteLayout>
    <PageHero
      kicker="Products"
      title="Smart transformers and smart meters"
      lead="Hardware that measures, reports and connects to Zenerlink. Every product is in development; specifications will be published with official datasheets."
      image="/images/concepts/meter-and-transformer"
      :crumbs="[{ label: 'Products' }]"
    />
    <section class="section bg-mist">
      <div class="container">
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="p in products" :key="p.slug" v-reveal :product="p" />
        </div>
        <p class="concept-note mt-8">Images are illustrative concept renders, not product photographs.</p>
      </div>
    </section>
    <CtaBand title="Need metering for a project?" text="Tell us about your site and we'll share where each product is in development." />
  </SiteLayout>
</template>
