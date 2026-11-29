<script setup lang="ts">
import { RouterLink } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
import ConceptImage from "../components/ui/ConceptImage.vue";
import ProductCard from "../components/ui/ProductCard.vue";
import ProductVisual from "../components/ui/ProductVisual.vue";
import StatusBadge from "../components/ui/StatusBadge.vue";
import EcosystemDiagram from "../components/ui/EcosystemDiagram.vue";
import DashboardMockup from "../components/ui/DashboardMockup.vue";
import EnquiryForm from "../components/ui/EnquiryForm.vue";
import Icon from "../components/ui/Icon.vue";
import { products, findProduct } from "../data/products";
import { solutions } from "../data/solutions";
import { capabilities } from "../data/technology";

const transformer = findProduct("smart-transformers")!;
const meter = findProduct("single-phase-smart-meter")!;
const others = products.filter((p) => !p.featured);

const zenerlinkFeatures = [
  "Real-time consumption monitoring",
  "Remote electricity purchases",
  "Prepaid token management",
  "Daily, weekly and monthly analytics",
  "Electricity balance monitoring",
  "Multiple meter management",
  "Consumption notifications",
  "Remote meter management",
  "Energy provider dashboards",
];
const partners = [
  "Property developers",
  "Electricity distribution companies",
  "Solar installation companies",
  "Mini-grid operators",
  "Hardware manufacturers",
  "Meter distributors",
  "Technology partners",
  "Government and institutions",
];
</script>

<template>
  <SiteLayout>
    <!-- A · Hero -->
    <section class="pt-16 text-center md:pt-24">
      <div class="container">
        <p v-reveal class="eyebrow">Zieon Metering</p>
        <h1 v-reveal="60" class="h-hero mx-auto mt-4 max-w-4xl">Intelligent Metering. Smarter Energy.</h1>
        <p v-reveal="120" class="lead mx-auto mt-6 max-w-2xl">
          Developing intelligent metering technologies and connected energy solutions for homes, businesses and energy providers across Africa.
        </p>
        <div v-reveal="180" class="mt-9 flex flex-wrap justify-center gap-4">
          <RouterLink to="/solutions" class="btn-primary">Explore Our Solutions</RouterLink>
          <RouterLink to="/partnerships" class="btn-ghost">Partner With Us</RouterLink>
        </div>
      </div>
      <div v-reveal="240" class="container mt-14 md:mt-20">
        <ConceptImage
          src="/images/concepts/meter-and-transformer.webp"
          small="/images/concepts/meter-and-transformer-960.webp"
          alt="Concept render of a Zieon smart meter and smart transformer on a lit platform, with homes, wind turbines and a city connected by green data lines"
          eager
          :width="1920"
          :height="1080"
          img-class="aspect-[4/3] rounded-[28px] object-cover object-[45%_50%] sm:aspect-auto sm:rounded-[32px]"
          note-class="text-center"
        />
      </div>
    </section>

    <!-- B · Company introduction -->
    <section class="section">
      <div class="container max-w-4xl text-center">
        <h2 v-reveal class="title-1">Building the Future of Energy Management</h2>
        <p v-reveal="80" class="lead mt-6">
          Zieon Metering is an energy technology company modernising how electricity is measured, monitored and managed. We pair intelligent
          hardware, meters and transformers that report on their own, with connected software, so customers, businesses and energy providers
          share one accurate picture of every unit.
        </p>
      </div>
    </section>

    <!-- C · Products: two flagships, then the range -->
    <section class="pb-20 md:pb-28">
      <div class="container grid gap-6 lg:grid-cols-2">
        <article v-for="(p, i) in [transformer, meter]" :key="p.slug" v-reveal="i * 80" class="tile flex flex-col overflow-hidden pt-12 text-center">
          <div class="px-8">
            <StatusBadge :status="p.status" />
            <h3 class="title-2 mt-2">{{ p.name }}</h3>
            <p class="body-2 mx-auto mt-2 max-w-sm text-[17px]">{{ p.short }}</p>
            <div class="mt-5 flex justify-center gap-6">
              <RouterLink :to="`/products/${p.slug}`" class="link">Learn more ›</RouterLink>
              <RouterLink :to="{ path: '/contact', query: { product: p.slug } }" class="link">Request information ›</RouterLink>
            </div>
          </div>
          <div class="mt-6"><ProductVisual :product="p" sizes="(min-width: 1024px) 50vw, 100vw" /></div>
        </article>
      </div>

      <div class="container mt-24">
        <div class="flex flex-wrap items-end justify-between gap-4">
          <h2 v-reveal class="title-2">The full range.</h2>
          <RouterLink to="/products" class="link">All products ›</RouterLink>
        </div>
        <div class="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          <ProductCard v-for="p in others" :key="p.slug" v-reveal :product="p" />
        </div>
        <p class="concept-note mt-10">All products are in development. Specifications will be published with official datasheets.</p>
      </div>
    </section>

    <!-- D · Solutions -->
    <section class="section bg-mist">
      <div class="container">
        <div class="max-w-2xl">
          <p v-reveal class="eyebrow">Solutions</p>
          <h2 v-reveal="60" class="title-1 mt-3">One platform. Every kind of supply.</h2>
        </div>
        <div v-reveal class="mt-12 overflow-hidden rounded-[32px]">
          <ConceptImage
            src="/images/concepts/connected-estate.webp"
            small="/images/concepts/connected-estate-960.webp"
            alt="Concept render of a connected African estate at dusk: homes with smart meters, a smart transformer, solar carports and an operations room"
            :width="1920"
            :height="1080"
            :concept="false"
          />
        </div>
        <p class="concept-note mt-3">Illustrative concept render.</p>
        <div class="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          <RouterLink v-for="s in solutions" :key="s.slug" :to="`/solutions/${s.slug}`" class="group bg-white p-8 transition-colors hover:bg-[#FCFCFD]">
            <Icon :name="s.icon" :size="28" class="text-green-ink" />
            <h3 class="title-3 mt-5">{{ s.name }}</h3>
            <p class="body-2 mt-2">{{ s.short }}</p>
            <p class="link mt-4 text-[15px]">Learn more ›</p>
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- E · Zenerlink -->
    <section class="section overflow-hidden">
      <div class="container text-center">
        <p v-reveal class="eyebrow">Zenerlink</p>
        <h2 v-reveal="60" class="title-1 mx-auto mt-3 max-w-4xl">The intelligent connection between people and energy.</h2>
        <p v-reveal="120" class="lead mx-auto mt-6 max-w-2xl">
          Zenerlink is the platform designed to connect Zieon smart meters with consumers, businesses and energy providers. Buying electricity
          for any Nigerian prepaid meter is live today; meter monitoring is in development.
        </p>
        <RouterLink v-reveal="160" to="/zenerlink" class="link mt-6">Discover Zenerlink ›</RouterLink>
      </div>
      <div v-reveal class="container relative mt-16 md:mt-20">
        <div class="mx-auto max-w-4xl md:pr-40"><DashboardMockup /></div>
        <img
          src="/images/zenerlink/phone-home.webp"
          alt="Zenerlink app home screen with a wallet balance, a home meter and recent purchases"
          width="585"
          height="1266"
          loading="lazy"
          class="relative mx-auto -mt-24 w-[220px] drop-shadow-[0_30px_50px_rgba(0,0,0,0.25)] md:absolute md:bottom-[-40px] md:right-[max(2rem,calc(50%-480px))] md:mt-0 md:w-[250px]"
        />
      </div>
      <div class="container mt-20">
        <ul class="mx-auto grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="f in zenerlinkFeatures" :key="f" class="flex gap-3 border-t border-black/[0.08] pt-4 text-[15px] text-ink-2">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green" />{{ f }}
          </li>
        </ul>
        <p class="concept-note mt-8 text-center">Interfaces shown are conceptual and use sample data.</p>
      </div>
    </section>

    <!-- F · How the ecosystem works -->
    <section class="section bg-mist">
      <div class="container">
        <div class="mx-auto max-w-2xl text-center">
          <p v-reveal class="eyebrow">How it works</p>
          <h2 v-reveal="60" class="title-1 mt-3">From the meter to the operator, in one flow.</h2>
        </div>
        <div v-reveal class="mt-14"><EcosystemDiagram /></div>
      </div>
    </section>

    <!-- G · Technology -->
    <section class="section">
      <div class="container">
        <div class="flex flex-wrap items-end justify-between gap-6">
          <div class="max-w-2xl">
            <p v-reveal class="eyebrow">Technology</p>
            <h2 v-reveal="60" class="title-1 mt-3">Engineered to connect.</h2>
            <p v-reveal="100" class="lead mt-5">The technologies we are exploring and developing across hardware, networks and software.</p>
          </div>
          <RouterLink to="/technology" class="link">Our technology ›</RouterLink>
        </div>
        <div class="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-black/[0.06] sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="c in capabilities" :key="c.title" class="bg-white p-7">
            <Icon :name="c.icon" :size="26" class="text-green-ink" />
            <h3 class="mt-5 text-[17px] font-semibold">{{ c.title }}</h3>
            <p class="body-2 mt-1.5">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- H · Vision for Africa -->
    <section class="container">
      <div v-reveal class="relative overflow-hidden rounded-[32px] bg-navy">
        <img
          src="/images/concepts/connected-estate.webp"
          srcset="/images/concepts/connected-estate-960.webp 960w, /images/concepts/connected-estate.webp 1920w"
          sizes="100vw"
          alt=""
          loading="lazy"
          class="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
        <div class="relative flex min-h-[560px] flex-col justify-end p-8 md:min-h-[640px] md:p-16">
          <h2 class="title-1 max-w-3xl !text-white">Powering Africa's Intelligent Energy Future</h2>
          <p class="mt-5 max-w-2xl text-[19px] leading-[1.42] text-white/80">
            Our ambition is energy that is easier to access, fair to pay for and transparent to use. Digital metering is how African cities,
            estates and mini-grids get there.
          </p>
          <p class="mt-6 text-[12px] text-white/50">Illustrative concept render.</p>
        </div>
      </div>
    </section>

    <!-- I · Partnerships -->
    <section class="section">
      <div class="container grid gap-14 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <p v-reveal class="eyebrow">Partnerships</p>
          <h2 v-reveal="60" class="title-1 mt-3">Build it with us.</h2>
          <p v-reveal="100" class="lead mt-5">We are looking for organisations to pilot, distribute, manufacture and integrate with Zieon Metering.</p>
          <ul class="mt-8 flex flex-wrap gap-2">
            <li v-for="p in partners" :key="p" class="rounded-full border border-ink-line px-3.5 py-1.5 text-[13px] text-ink-2">{{ p }}</li>
          </ul>
        </div>
        <div v-reveal class="tile p-7 md:p-10">
          <h3 class="title-3 mb-6">Partnership enquiry</h3>
          <EnquiryForm kind="partnership" />
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
