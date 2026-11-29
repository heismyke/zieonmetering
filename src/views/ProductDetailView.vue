<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
import ProductVisual from "../components/ui/ProductVisual.vue";
import ProductCard from "../components/ui/ProductCard.vue";
import StatusBadge from "../components/ui/StatusBadge.vue";
import NotFoundView from "./NotFoundView.vue";
import { findProduct, products } from "../data/products";
import { solutions } from "../data/solutions";

const props = defineProps<{ slug: string }>();
const product = computed(() => findProduct(props.slug));
const related = computed(() => products.filter((p) => p.slug !== props.slug).slice(0, 3));
const usedIn = computed(() => solutions.filter((s) => s.products.includes(props.slug)));
</script>

<template>
  <NotFoundView v-if="!product" />
  <SiteLayout v-else>
    <section class="container pt-16 text-center md:pt-24">
      <nav aria-label="Breadcrumb" class="text-[13px] text-ink-3">
        <RouterLink to="/products" class="hover:text-ink">Products</RouterLink> <span aria-hidden="true">›</span> {{ product.name }}
      </nav>
      <h1 v-reveal class="h-hero mx-auto mt-5 max-w-4xl">{{ product.name }}</h1>
      <p v-reveal="60" class="lead mx-auto mt-5 max-w-2xl">{{ product.short }}</p>
      <div v-reveal="100" class="mt-5"><StatusBadge :status="product.status" /></div>
      <div v-reveal="140" class="mt-8 flex flex-wrap justify-center gap-4">
        <RouterLink :to="{ path: '/contact', query: { product: product.slug, topic: 'info' } }" class="btn-primary">Request Information</RouterLink>
        <RouterLink :to="{ path: '/contact', query: { product: product.slug, topic: 'quote' } }" class="btn-ghost">Request a Quotation</RouterLink>
      </div>
      <div v-reveal="200" class="mx-auto mt-14 max-w-5xl"><ProductVisual :product="product" eager large sizes="(min-width: 1024px) 1000px, 100vw" /></div>
    </section>

    <section class="section">
      <div class="container grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
        <div>
          <h2 v-reveal class="title-2">Overview</h2>
          <p v-reveal="60" class="lead mt-5">{{ product.overview }}</p>
        </div>
        <div class="space-y-12">
          <div v-reveal>
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Intended features</h3>
            <ul class="mt-4 divide-y divide-black/[0.07] border-y border-black/[0.07]">
              <li v-for="f in product.features" :key="f" class="flex gap-3 py-3.5 text-[17px]"><span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />{{ f }}</li>
            </ul>
          </div>
          <div v-reveal>
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Applications</h3>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li v-for="a in product.applications" :key="a" class="rounded-full bg-mist px-4 py-2 text-[15px]">{{ a }}</li>
            </ul>
          </div>
          <div v-reveal class="tile p-7">
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Development status</h3>
            <p class="mt-3 text-[17px]">
              <span class="font-semibold">{{ product.status }}.</span>
              This product is not on sale yet. Technical specifications will be published here once official datasheets are available.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section v-if="usedIn.length" class="section bg-mist">
      <div class="container">
        <h2 v-reveal class="title-2">Where it fits</h2>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink v-for="s in usedIn" :key="s.slug" :to="`/solutions/${s.slug}`" class="rounded-full bg-white px-5 py-2.5 text-[15px] font-medium hover:text-green-ink">{{ s.name }} ›</RouterLink>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 v-reveal class="title-2">More from Zieon</h2>
        <div class="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="p in related" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
