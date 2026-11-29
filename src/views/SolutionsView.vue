<script setup lang="ts">
import { RouterLink } from "vue-router";
import { ArrowRight } from "lucide-vue-next";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageHero from "../components/ui/PageHero.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon from "../components/ui/Icon.vue";
import { solutions } from "../data/solutions";
</script>

<template>
  <SiteLayout>
    <PageHero
      title="Metering for every place power is used"
      lead="From a single apartment to a distribution network, the same connected hardware and software adapt to how each customer buys and manages electricity."
      image="/images/concepts/connected-estate"
      :crumbs="[{ label: 'Solutions' }]"
    />
    <section class="section bg-mist">
      <div class="container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <RouterLink v-for="s in solutions" :key="s.slug" v-reveal :to="`/solutions/${s.slug}`" class="group flex flex-col bg-white">
          <div class="relative aspect-[16/9] overflow-hidden bg-navy">
            <img :src="`${s.image}-960.webp`" alt="" loading="lazy" class="h-full w-full object-cover grayscale transition-transform duration-700 group-hover:scale-[1.03]" />
            <span class="absolute left-0 top-0 grid h-12 w-12 place-items-center bg-white text-ink"><Icon :name="s.icon" :size="22" /></span>
          </div>
          <div class="flex flex-1 flex-col p-7">
            <h2 class="title-3 group-hover:underline group-hover:underline-offset-4">{{ s.name }}</h2>
            <p class="small mt-2 flex-1">{{ s.short }}</p>
            <span class="link mt-6">Explore <ArrowRight :size="16" /></span>
          </div>
        </RouterLink>
      </div>
      <p class="concept-note container mt-6">Images are illustrative concept renders.</p>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
