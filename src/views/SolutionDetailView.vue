<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
import ProductCard from "../components/ui/ProductCard.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon from "../components/ui/Icon.vue";
import NotFoundView from "./NotFoundView.vue";
import { findSolution, solutions } from "../data/solutions";
import { findProduct, type Product } from "../data/products";

const props = defineProps<{ slug: string }>();
const solution = computed(() => findSolution(props.slug));
const items = computed(() => (solution.value?.products ?? []).map(findProduct).filter((p): p is Product => !!p));
const others = computed(() => solutions.filter((s) => s.slug !== props.slug));
</script>

<template>
  <NotFoundView v-if="!solution" />
  <SiteLayout v-else>
    <section class="container pb-16 pt-16 md:pt-24">
      <nav aria-label="Breadcrumb" class="text-[13px] text-ink-3">
        <RouterLink to="/solutions" class="hover:text-ink">Solutions</RouterLink> <span aria-hidden="true">›</span> {{ solution.name }}
      </nav>
      <Icon v-reveal :name="solution.icon" :size="40" class="mt-10 text-green-ink" />
      <h1 v-reveal="60" class="h-hero mt-6 max-w-4xl">{{ solution.name }}</h1>
      <p v-reveal="120" class="lead mt-6 max-w-3xl">{{ solution.intro }}</p>
    </section>

    <section class="container grid gap-6 pb-24 md:grid-cols-2">
      <div v-reveal class="tile p-8 md:p-10">
        <h2 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">The challenge</h2>
        <ul class="mt-5 space-y-4">
          <li v-for="c in solution.challenges" :key="c" class="text-[21px] font-semibold leading-snug tracking-[-0.015em]">{{ c }}</li>
        </ul>
      </div>
      <div v-reveal="80" class="tile p-8 md:p-10">
        <h2 class="text-[13px] font-semibold uppercase tracking-[0.12em] text-green-ink">Our approach</h2>
        <ul class="mt-5 space-y-4">
          <li v-for="a in solution.approach" :key="a" class="text-[21px] font-semibold leading-snug tracking-[-0.015em]">{{ a }}</li>
        </ul>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container">
        <h2 v-reveal class="title-2">Products for {{ solution.name.toLowerCase() }}</h2>
        <div class="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="p in items" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 v-reveal class="title-2">Other solutions</h2>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink v-for="s in others" :key="s.slug" :to="`/solutions/${s.slug}`" class="rounded-full bg-mist px-5 py-2.5 text-[15px] font-medium hover:text-green-ink">{{ s.name }} ›</RouterLink>
        </div>
      </div>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
