<script setup lang="ts">
import { computed, ref } from "vue";
import { RouterLink } from "vue-router";
import { ArrowRight, Check } from "lucide-vue-next";
import SiteLayout from "../components/site/SiteLayout.vue";
import SectionHead from "../components/ui/SectionHead.vue";
import ProductVisual from "../components/ui/ProductVisual.vue";
import StatusBadge from "../components/ui/StatusBadge.vue";
import EcosystemDiagram from "../components/ui/EcosystemDiagram.vue";
import EnquiryForm from "../components/ui/EnquiryForm.vue";
import Icon from "../components/ui/Icon.vue";
import { products, findProduct } from "../data/products";
import { solutions } from "../data/solutions";
import { capabilities } from "../data/technology";
import { ZENERLINK_URL } from "../data/company";

const flagships = [findProduct("smart-transformers")!, findProduct("single-phase-smart-meter")!];
const portfolio = products.filter((p) => !p.featured);

const tab = ref(solutions[0]!.slug);
const sol = computed(() => solutions.find((s) => s.slug === tab.value)!);

const facts = [
  ["Smart transformers", "and six smart metering product lines in development"],
  ["Zenerlink", "live today for prepaid electricity purchases on every Nigerian DisCo"],
  ["One platform", "connecting meters, transformers, customers and providers"],
  ["Zieon Energies", "part of a group building Africa's digital energy infrastructure"],
];
const zenerlinkFeatures = [
  "Real-time consumption monitoring",
  "Remote electricity unit purchases",
  "Prepaid token management",
  "Daily, weekly and monthly analytics",
  "Electricity balance monitoring",
  "Multiple meter management",
  "Energy consumption notifications",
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
  "Government and institutional organisations",
];
const vision = [
  ["Accessibility", "Reliable electricity for more homes and businesses"],
  ["Transparency", "Every unit measured and explained"],
  ["Efficiency", "Networks that find faults before they spread"],
  ["Digitalisation", "Payments and data that move instantly"],
];
</script>

<template>
  <SiteLayout>
    <!-- A · Hero -->
    <section class="relative overflow-hidden bg-navy text-white">
      <img
        src="/images/concepts/meter-and-transformer.webp"
        srcset="/images/concepts/meter-and-transformer-960.webp 960w, /images/concepts/meter-and-transformer.webp 1920w"
        sizes="100vw"
        alt="Concept render of a Zieon smart meter and smart transformer on a lit platform, with homes, wind turbines and a city connected by data lines"
        width="1920"
        height="1080"
        fetchpriority="high"
        class="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
      />
      <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(11,21,36,0.97)_0%,rgba(11,21,36,0.88)_38%,rgba(11,21,36,0.2)_75%,rgba(11,21,36,0)_100%)]" />
      <div class="absolute inset-0 bg-navy/60 md:hidden" />
      <div class="container relative flex min-h-[600px] flex-col justify-center py-20 lg:min-h-[720px]">
        <p class="kicker-light">Smart metering for Africa</p>
        <h1 class="display mt-6 max-w-2xl !text-white">Intelligent Metering.<br />Smarter Energy.</h1>
        <p class="mt-6 max-w-xl text-[19px] leading-[1.6] text-white/80">
          Developing intelligent metering technologies and connected energy solutions for homes, businesses and energy providers across Africa.
        </p>
        <div class="mt-10 flex flex-wrap gap-3">
          <RouterLink to="/solutions" class="btn-primary">Explore Our Solutions <ArrowRight :size="17" /></RouterLink>
          <RouterLink to="/partnerships" class="btn-outline-light">Partner With Us</RouterLink>
        </div>
        <p class="absolute bottom-6 right-6 text-[12px] text-white/50 lg:right-10">Illustrative concept render</p>
      </div>
    </section>

    <!-- Facts strip -->
    <section class="border-b border-ink-line bg-white">
      <div class="container grid divide-y divide-ink-line md:grid-cols-4 md:divide-x md:divide-y-0">
        <div v-for="(f, i) in facts" :key="f[0]" class="py-8 md:px-8" :class="i === 0 ? 'md:pl-0' : ''">
          <p class="text-[20px] font-semibold text-navy">{{ f[0] }}</p>
          <p class="small mt-1.5">{{ f[1] }}</p>
        </div>
      </div>
    </section>

    <!-- B · Company introduction -->
    <section class="section">
      <div class="container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div v-reveal>
          <p class="kicker">Who we are</p>
          <h2 class="title-1 mt-4">Building the Future of Energy Management</h2>
        </div>
        <div v-reveal="80">
          <p class="lead">
            Zieon Metering is an energy technology company modernising how electricity is measured, monitored and managed across Africa.
          </p>
          <p class="mt-5 text-ink-3">
            We combine intelligent hardware, smart meters and smart transformers that report on their own, with connected software through the
            Zenerlink platform. The result is one accurate, shared picture of energy for customers, businesses and the providers who supply them.
          </p>
          <RouterLink to="/about" class="link mt-8">About Zieon Metering <ArrowRight :size="16" /></RouterLink>
        </div>
      </div>
    </section>

    <!-- C · Products -->
    <section class="section bg-mist">
      <div class="container">
        <SectionHead kicker="Our products" title="Hardware for a connected grid" :link="{ label: 'View all products', to: '/products' }" />
        <div class="mt-12 grid gap-6 lg:grid-cols-2">
          <RouterLink v-for="p in flagships" :key="p.slug" v-reveal :to="`/products/${p.slug}`" class="group flex flex-col bg-white">
            <ProductVisual :product="p" ratio="aspect-[16/11]" sizes="(min-width: 1024px) 50vw, 100vw" />
            <div class="flex flex-1 flex-col p-8">
              <StatusBadge :status="p.status" class="self-start" />
              <h3 class="title-2 mt-4 group-hover:text-green-ink">{{ p.name }}</h3>
              <p class="mt-3 text-ink-3">{{ p.overview }}</p>
              <p class="mt-5 text-[13px] text-ink-4">For {{ p.applications.join(" · ").toLowerCase() }}</p>
              <span class="link mt-6">Learn more <ArrowRight :size="16" class="transition-transform group-hover:translate-x-0.5" /></span>
            </div>
          </RouterLink>
        </div>

        <div class="mt-6 bg-white">
          <div class="border-b border-ink-line px-8 py-5">
            <h3 class="text-[13px] font-semibold uppercase tracking-[0.14em] text-ink-3">Metering portfolio</h3>
          </div>
          <RouterLink
            v-for="p in portfolio"
            :key="p.slug"
            :to="`/products/${p.slug}`"
            class="group grid items-center gap-3 border-b border-ink-line px-8 py-6 last:border-b-0 hover:bg-mist/60 md:grid-cols-[56px_1.1fr_1.4fr_auto] md:gap-8"
          >
            <span class="grid h-12 w-12 place-items-center border border-ink-line text-navy"><Icon :name="p.icon" :size="24" :stroke="1.5" /></span>
            <span>
              <span class="block text-[17px] font-semibold text-ink group-hover:text-green-ink">{{ p.name }}</span>
              <span class="mt-1 block text-[13px] text-ink-4">{{ p.applications.slice(0, 3).join(" · ") }}</span>
            </span>
            <span class="small">{{ p.short }}</span>
            <span class="flex items-center gap-5">
              <StatusBadge :status="p.status" />
              <ArrowRight :size="18" class="text-green-ink transition-transform group-hover:translate-x-1" />
            </span>
          </RouterLink>
        </div>
        <p class="concept-note mt-5">Products are in development. Specifications will be published with official datasheets.</p>
      </div>
    </section>

    <!-- D · Solutions (tabs) -->
    <section class="section">
      <div class="container">
        <SectionHead kicker="Our solutions" title="Built for every part of the energy value chain" :link="{ label: 'View all solutions', to: '/solutions' }" />
        <div class="mt-12 grid border border-ink-line lg:grid-cols-[320px_1fr]">
          <div class="flex overflow-x-auto border-b border-ink-line lg:flex-col lg:border-b-0 lg:border-r" role="tablist" aria-label="Solutions">
            <button
              v-for="s in solutions"
              :id="`tab-${s.slug}`"
              :key="s.slug"
              type="button"
              role="tab"
              :aria-selected="tab === s.slug"
              :aria-controls="`panel-${s.slug}`"
              class="flex shrink-0 items-center gap-3 border-b-[3px] px-6 py-5 text-left text-[15px] font-semibold transition-colors lg:border-b-0 lg:border-l-[3px]"
              :class="tab === s.slug ? 'border-green bg-mist text-ink' : 'border-transparent text-ink-3 hover:bg-mist/60 hover:text-ink'"
              @click="tab = s.slug"
            >
              <Icon :name="s.icon" :size="20" :class="tab === s.slug ? 'text-green-ink' : ''" />
              {{ s.name }}
            </button>
          </div>
          <div :id="`panel-${sol.slug}`" role="tabpanel" :aria-labelledby="`tab-${sol.slug}`" class="grid md:grid-cols-[1.05fr_1fr]">
            <div class="relative min-h-[260px] overflow-hidden bg-navy">
              <img :key="sol.image" :src="`${sol.image}-960.webp`" alt="" class="absolute inset-0 h-full w-full object-cover" loading="lazy" />
              <span class="absolute bottom-0 left-0 bg-navy/70 px-2.5 py-1 text-[11px] text-white/70">Concept render</span>
            </div>
            <div class="p-8 lg:p-10">
              <h3 class="title-2">{{ sol.name }}</h3>
              <p class="mt-4 text-ink-3">{{ sol.intro }}</p>
              <ul class="mt-6 space-y-3">
                <li v-for="a in sol.approach" :key="a" class="flex gap-3 text-[15px] text-ink-2"><Check :size="18" class="mt-0.5 shrink-0 text-green-ink" />{{ a }}</li>
              </ul>
              <RouterLink :to="`/solutions/${sol.slug}`" class="link mt-8">Explore this solution <ArrowRight :size="16" /></RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- E · Zenerlink -->
    <section class="section bg-navy text-white">
      <div class="container">
        <div class="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <p class="kicker-light">Zenerlink ecosystem</p>
            <h2 class="title-1 mt-4 !text-white">The intelligent connection between people and energy.</h2>
            <p class="mt-6 text-[18px] leading-[1.6] text-white/70">
              Zenerlink is designed to connect intelligent electricity meters with consumers, businesses and energy providers in one platform.
              Prepaid electricity purchases for every Nigerian DisCo are live today; meter monitoring and provider tools are in development.
            </p>
            <div class="mt-8 flex flex-wrap gap-3">
              <RouterLink to="/zenerlink" class="btn-primary">Discover Zenerlink <ArrowRight :size="17" /></RouterLink>
              <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="btn-outline-light">Buy electricity</a>
            </div>
          </div>
          <figure v-reveal>
            <img
              src="/images/concepts/zenerlink-platform.webp"
              srcset="/images/concepts/zenerlink-platform-960.webp 960w, /images/concepts/zenerlink-platform.webp 1672w"
              sizes="(min-width: 1024px) 55vw, 100vw"
              alt="Concept render of the Zenerlink platform on a phone and a desktop dashboard, showing usage, prepaid balance, meter status and assets"
              width="1672"
              height="941"
              loading="lazy"
              class="w-full"
            />
            <figcaption class="mt-3 text-[12px] text-white/45">Conceptual interface. Figures are sample data.</figcaption>
          </figure>
        </div>
        <ul class="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="f in zenerlinkFeatures" :key="f" class="flex items-center gap-3 bg-navy px-6 py-5 text-[15px] text-white/85">
            <span class="h-1.5 w-1.5 shrink-0 rounded-full bg-green" />{{ f }}
          </li>
        </ul>
      </div>
    </section>

    <!-- F · How the ecosystem works -->
    <section class="section bg-mist">
      <div class="container">
        <SectionHead
          kicker="How our ecosystem works"
          title="From the meter to the operator"
          lead="Data and payments move between devices, the network and the Zenerlink cloud. Select a part to see its role."
        />
        <div v-reveal class="mt-14 bg-white p-6 md:p-12"><EcosystemDiagram /></div>
      </div>
    </section>

    <!-- G · Technology -->
    <section class="section">
      <div class="container">
        <SectionHead kicker="Our technology" title="The technologies we are developing" :link="{ label: 'Explore our technology', to: '/technology' }" />
        <div class="mt-12 grid border-l border-t border-ink-line sm:grid-cols-2 lg:grid-cols-4">
          <div v-for="(c, i) in capabilities" :key="c.title" class="border-b border-r border-ink-line p-8">
            <div class="flex items-center justify-between">
              <Icon :name="c.icon" :size="28" class="text-green-ink" />
              <span class="text-[13px] font-semibold text-ink-4">0{{ i + 1 }}</span>
            </div>
            <h3 class="mt-6 text-[17px] font-semibold">{{ c.title }}</h3>
            <p class="small mt-2">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- H · Vision for Africa -->
    <section class="relative overflow-hidden bg-navy text-white">
      <img
        src="/images/concepts/connected-estate.webp"
        srcset="/images/concepts/connected-estate-960.webp 960w, /images/concepts/connected-estate.webp 1920w"
        sizes="100vw"
        alt=""
        loading="lazy"
        class="absolute inset-0 h-full w-full object-cover"
      />
      <div class="absolute inset-0 bg-[linear-gradient(0deg,rgba(11,21,36,0.95)_0%,rgba(11,21,36,0.6)_50%,rgba(11,21,36,0.25)_100%)]" />
      <div class="container relative flex min-h-[620px] flex-col justify-end py-20">
        <p class="kicker-light">Our vision</p>
        <h2 class="display mt-5 max-w-3xl !text-white">Powering Africa's Intelligent Energy Future</h2>
        <div class="mt-10 grid max-w-4xl gap-8 sm:grid-cols-4">
          <div v-for="v in vision" :key="v[0]" class="border-t-2 border-green pt-4">
            <p class="font-semibold text-white">{{ v[0] }}</p>
            <p class="mt-1 text-[14px] text-white/65">{{ v[1] }}</p>
          </div>
        </div>
        <p class="mt-10 text-[12px] text-white/45">Illustrative concept render</p>
      </div>
    </section>

    <!-- I · Partnerships -->
    <section class="section bg-mist">
      <div class="container grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <div>
          <p class="kicker">Partnerships</p>
          <h2 class="title-1 mt-4">Partner with Zieon Metering</h2>
          <p class="lead mt-5">We work with organisations that want to pilot, distribute, manufacture or integrate smart metering.</p>
          <ul class="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <li v-for="p in partners" :key="p" class="flex gap-3 text-[15px] text-ink-2"><Check :size="18" class="mt-0.5 shrink-0 text-green-ink" />{{ p }}</li>
          </ul>
        </div>
        <div class="border-t-[3px] border-green bg-white p-8 md:p-10">
          <h3 class="title-2">Partnership enquiry</h3>
          <p class="small mb-8 mt-2">Tell us about your organisation and what you'd like to build.</p>
          <EnquiryForm kind="partnership" />
        </div>
      </div>
    </section>
  </SiteLayout>
</template>
