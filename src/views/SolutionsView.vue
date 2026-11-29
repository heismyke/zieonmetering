<script setup lang="ts">
import { RouterLink } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
import PageIntro from "../components/ui/PageIntro.vue";
import ConceptImage from "../components/ui/ConceptImage.vue";
import CtaBand from "../components/ui/CtaBand.vue";
import Icon from "../components/ui/Icon.vue";
import { solutions } from "../data/solutions";
</script>

<template>
  <SiteLayout>
    <PageIntro
      eyebrow="Solutions"
      title="Metering for every place power is used."
      lead="From a single apartment to a distribution network, the same connected hardware and software adapt to how each customer buys and manages electricity."
    />
    <section class="container">
      <ConceptImage
        v-reveal
        src="/images/concepts/connected-estate.webp"
        small="/images/concepts/connected-estate-960.webp"
        alt="Concept render of a connected estate with smart meters on homes, a smart transformer and an operations room"
        :width="1920"
        :height="1080"
        eager
        img-class="rounded-[32px]"
      />
    </section>
    <section class="section">
      <div class="container divide-y divide-black/[0.08] border-y border-black/[0.08]">
        <RouterLink
          v-for="s in solutions"
          :key="s.slug"
          v-reveal
          :to="`/solutions/${s.slug}`"
          class="group grid items-center gap-4 py-10 md:grid-cols-[64px_1fr_1.2fr_auto] md:gap-10"
        >
          <Icon :name="s.icon" :size="32" class="text-green-ink" />
          <h2 class="title-2">{{ s.name }}</h2>
          <p class="body-2 text-[17px]">{{ s.intro.split(". ")[0] }}.</p>
          <span class="link">Learn more ›</span>
        </RouterLink>
      </div>
    </section>
    <CtaBand />
  </SiteLayout>
</template>
