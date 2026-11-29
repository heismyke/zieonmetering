<script setup lang="ts">
import { computed } from "vue";
import { RouterLink } from "vue-router";
import { ArrowRight, Check } from "lucide-vue-next";
import SiteLayout from "../components/site/SiteLayout.vue";
import ProductVisual from "../components/ui/ProductVisual.vue";
import ProductCard from "../components/ui/ProductCard.vue";
import StatusBadge from "../components/ui/StatusBadge.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon from "../components/ui/Icon.vue";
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
    <section class="border-b border-ink-line bg-white">
      <div class="container pt-8">
        <nav aria-label="Breadcrumb" class="text-[13px] text-ink-3">
          <RouterLink to="/" class="hover:text-ink">Home</RouterLink><span class="mx-2">/</span>
          <RouterLink to="/products" class="hover:text-ink">Products</RouterLink><span class="mx-2">/</span>
          <span class="text-ink">{{ product.name }}</span>
        </nav>
      </div>
      <div class="container grid items-center gap-12 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-16">
        <ProductVisual :product="product" eager sizes="(min-width: 1024px) 55vw, 100vw" />
        <div>
          <StatusBadge :status="product.status" />
          <h1 class="display mt-5">{{ product.name }}</h1>
          <p class="lead mt-5">{{ product.short }}</p>
          <div class="mt-9 flex flex-wrap gap-3">
            <RouterLink :to="{ path: '/contact', query: { product: product.slug, topic: 'info' } }" class="btn-navy">Request Information</RouterLink>
            <RouterLink :to="{ path: '/contact', query: { product: product.slug, topic: 'quote' } }" class="btn-outline">Request a Quotation</RouterLink>
          </div>
        </div>
      </div>
      <div class="container">
        <ul class="flex gap-8 overflow-x-auto text-[14px] font-semibold text-ink-3">
          <li v-for="[id, l] in [['overview', 'Overview'], ['features', 'Intended features'], ['applications', 'Applications'], ['status', 'Development status']]" :key="id">
            <a :href="`#${id}`" class="block border-b-[3px] border-transparent py-4 hover:border-green hover:text-ink">{{ l }}</a>
          </li>
        </ul>
      </div>
    </section>

    <section id="overview" class="section scroll-mt-28">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker">Overview</p>
        <p class="text-[22px] leading-[1.55] text-ink">{{ product.overview }}</p>
      </div>
    </section>

    <section id="features" class="scroll-mt-28 border-y border-ink-line bg-mist">
      <div class="container grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker">Intended features</p>
        <ul class="grid gap-px bg-ink-line sm:grid-cols-2">
          <li
            v-for="(f, i) in product.features"
            :key="f"
            class="flex gap-3 bg-white p-6 text-[16px] text-ink"
            :class="product.features.length % 2 && i === product.features.length - 1 ? 'sm:col-span-2' : ''"
          >
            <Check :size="20" class="mt-0.5 shrink-0 text-green-ink" />{{ f }}
          </li>
        </ul>
      </div>
    </section>

    <section id="applications" class="section scroll-mt-28">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker">Applications</p>
        <div>
          <ul class="divide-y divide-ink-line border-y border-ink-line">
            <li v-for="a in product.applications" :key="a" class="py-4 text-[18px] font-medium text-ink">{{ a }}</li>
          </ul>
          <div v-if="usedIn.length" class="mt-10">
            <p class="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink-3">Related solutions</p>
            <div class="mt-4 flex flex-wrap gap-3">
              <RouterLink v-for="s in usedIn" :key="s.slug" :to="`/solutions/${s.slug}`" class="inline-flex items-center gap-2 border border-ink-line px-4 py-2.5 text-[14px] font-semibold hover:border-navy">
                <Icon :name="s.icon" :size="16" class="text-green-ink" />{{ s.name }}
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="status" class="scroll-mt-28 bg-navy text-white">
      <div class="container grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
        <p class="kicker-light">Development status</p>
        <div>
          <p class="title-2 !text-white">{{ product.status }}</p>
          <p class="mt-4 text-[18px] text-white/70">
            This product is not commercially available yet. Technical specifications and certifications will be published here once official
            datasheets are available. Register your interest to hear first.
          </p>
          <RouterLink :to="{ path: '/contact', query: { product: product.slug, topic: 'info' } }" class="link-light mt-7">Register interest <ArrowRight :size="16" /></RouterLink>
        </div>
      </div>
    </section>

    <section class="section bg-mist">
      <div class="container">
        <h2 class="title-1">Other products</h2>
        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="p in related" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
