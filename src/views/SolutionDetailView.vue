<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { Check, Minus } from "lucide-vue-next";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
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
    <PageHero
      kicker="Solutions"
      :title="solution.name"
      :lead="solution.short"
      :image="solution.image"
      :crumbs="[{ label: 'Solutions', to: '/solutions' }, { label: solution.name }]"
    />
    <section class="section">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker">Overview</p>
        <p class="text-[22px] leading-[1.55] text-ink">{{ solution.intro }}</p>
      </div>
    </section>
    <section class="border-y border-ink-line bg-mist">
      <div class="container grid gap-px bg-ink-line py-0 md:grid-cols-2">
        <div class="bg-mist py-16 md:pr-12">
          <p class="kicker">The challenge</p>
          <ul class="mt-8 space-y-5">
            <li v-for="c in solution.challenges" :key="c" class="flex gap-4 text-[19px] font-medium text-ink"><Minus :size="20" class="mt-1 shrink-0 text-ink-4" />{{ c }}</li>
          </ul>
        </div>
        <div class="bg-mist py-16 md:pl-12">
          <p class="kicker">Our approach</p>
          <ul class="mt-8 space-y-5">
            <li v-for="a in solution.approach" :key="a" class="flex gap-4 text-[19px] font-medium text-ink"><Check :size="20" class="mt-1 shrink-0 text-green-ink" />{{ a }}</li>
          </ul>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <p class="kicker">Products</p>
        <h2 class="title-1 mt-4">What we're developing for {{ solution.name.toLowerCase() }}</h2>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="p in items" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>
    <section class="border-t border-ink-line bg-mist py-14">
      <div class="container">
        <p class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Other solutions</p>
        <div class="mt-5 flex flex-wrap gap-3">
          <RouterLink v-for="s in others" :key="s.slug" :to="`/solutions/${s.slug}`" class="inline-flex items-center gap-2 border border-ink-line bg-white px-4 py-2.5 text-[14px] font-semibold hover:border-navy">
            <Icon :name="s.icon" :size="16" class="text-green-ink" />{{ s.name }}
          </RouterLink>
        </div>
      </div>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
