<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-vue-next";
import BrandLogo from "./BrandLogo.vue";
import { primaryNav, type NavItem } from "../../data/navigation";
import { ZENERLINK_URL } from "../../data/company";

const route = useRoute();
const openMenu = ref<string | null>(null);
const mobileOpen = ref(false);
const mobileGroup = ref<string | null>(null);
const scrolled = ref(false);
let closeTimer: number | undefined;

const isActive = (item: NavItem) => route.path === item.to || route.path.startsWith(`${item.to}/`);

function hoverOpen(label: string) {
  window.clearTimeout(closeTimer);
  openMenu.value = label;
}
function hoverClose() {
  window.clearTimeout(closeTimer);
  closeTimer = window.setTimeout(() => (openMenu.value = null), 150);
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") {
    openMenu.value = null;
    mobileOpen.value = false;
  }
};
const onScroll = () => (scrolled.value = window.scrollY > 8);

watch(
  () => route.fullPath,
  () => {
    openMenu.value = null;
    mobileOpen.value = false;
  },
);
watch(mobileOpen, (v) => (document.documentElement.style.overflow = v ? "hidden" : ""));
onMounted(() => {
  window.addEventListener("keydown", onKey);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKey);
  window.removeEventListener("scroll", onScroll);
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50" @mouseleave="hoverClose">
    <!-- Utility bar -->
    <div class="hidden bg-navy text-[13px] text-white/70 lg:block">
      <div class="container flex h-9 items-center justify-between">
        <p>Zieon Metering — A Zieon Energies Company</p>
        <ul class="flex items-center gap-6">
          <li><a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="inline-flex items-center gap-1 hover:text-white">Buy electricity on Zenerlink <ArrowUpRight :size="13" /></a></li>
          <li><RouterLink to="/partnerships" class="hover:text-white">Partnerships</RouterLink></li>
          <li><RouterLink to="/contact" class="hover:text-white">Contact Us</RouterLink></li>
        </ul>
      </div>
    </div>

    <!-- Main bar -->
    <div class="relative z-10 border-b bg-white transition-shadow" :class="scrolled || openMenu ? 'border-ink-line shadow-[0_2px_12px_rgba(10,10,10,0.06)]' : 'border-ink-line'">
      <nav class="container flex h-16 items-center justify-between gap-8 lg:h-[72px]" aria-label="Main">
        <BrandLogo />
        <ul class="hidden h-full items-stretch gap-1 xl:gap-2 lg:flex">
          <li v-for="item in primaryNav" :key="item.label" class="flex" @mouseenter="item.menu ? hoverOpen(item.label) : hoverClose()">
            <RouterLink
              v-if="!item.menu"
              :to="item.to"
              class="relative flex items-center px-2.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink xl:px-3"
              :class="isActive(item) ? 'text-ink after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:bg-ink' : ''"
            >{{ item.label }}</RouterLink>
            <button
              v-else
              type="button"
              class="relative flex items-center gap-1 px-2.5 text-[15px] font-medium transition-colors hover:text-ink xl:px-3"
              :class="[
                isActive(item) || openMenu === item.label ? 'text-ink' : 'text-ink-2',
                openMenu === item.label || isActive(item) ? 'after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:bg-ink' : '',
              ]"
              :aria-expanded="openMenu === item.label"
              :aria-controls="`mega-${item.label}`"
              @click="openMenu = openMenu === item.label ? null : item.label"
              @focus="hoverOpen(item.label)"
            >
              {{ item.label }}
              <ChevronDown :size="15" class="transition-transform" :class="openMenu === item.label ? 'rotate-180' : ''" />
            </button>
          </li>
        </ul>
        <div class="flex items-center gap-2">
          <RouterLink to="/partnerships" class="btn-primary btn-sm hidden sm:inline-flex">Partner With Us</RouterLink>
          <button
            type="button"
            class="-mr-2 grid h-11 w-11 place-items-center text-ink lg:hidden"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-menu"
            :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" :size="24" />
            <Menu v-else :size="24" />
          </button>
        </div>
      </nav>
    </div>

    <!-- Mega-menu -->
    <Transition enter-active-class="transition duration-200 ease-out" enter-from-class="opacity-0 -translate-y-1" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <div v-if="openMenu" class="absolute inset-x-0 hidden border-b border-ink-line bg-white shadow-[0_24px_48px_rgba(10,10,10,0.12)] lg:block" @mouseenter="hoverOpen(openMenu)">
        <template v-for="item in primaryNav" :key="item.label">
          <div v-if="item.menu && openMenu === item.label" :id="`mega-${item.label}`" class="container grid grid-cols-[260px_1fr_300px] gap-12 py-10">
            <div class="border-r border-ink-line pr-10">
              <p class="title-2">{{ item.menu.intro.title }}</p>
              <p class="small mt-3">{{ item.menu.intro.text }}</p>
              <RouterLink :to="item.menu.intro.to" class="link mt-6">{{ item.menu.intro.cta }} <ArrowRight :size="16" /></RouterLink>
            </div>
            <ul class="grid grid-cols-2 content-start gap-x-10 gap-y-1">
              <li v-for="l in item.menu.links" :key="l.to">
                <RouterLink :to="l.to" class="group block border-b border-transparent py-2.5 hover:border-ink-line">
                  <span class="flex items-center gap-1.5 text-[15px] font-semibold text-ink group-hover:underline group-hover:underline-offset-4">{{ l.label }}</span>
                  <span class="mt-0.5 block text-[13px] leading-snug text-ink-3">{{ l.text }}</span>
                </RouterLink>
              </li>
            </ul>
            <RouterLink :to="item.menu.feature.to" class="group block bg-mist">
              <img :src="item.menu.feature.image" alt="" class="aspect-[16/10] w-full object-cover" :class="item.label === 'Solutions' ? 'grayscale' : ''" loading="lazy" />
              <div class="p-5">
                <p class="text-[15px] font-semibold text-ink group-hover:underline group-hover:underline-offset-4">{{ item.menu.feature.title }}</p>
                <p class="mt-1 text-[13px] text-ink-3">{{ item.menu.feature.text }}</p>
              </div>
            </RouterLink>
          </div>
        </template>
      </div>
    </Transition>

    <!-- Mobile menu -->
    <div v-if="mobileOpen" id="mobile-menu" class="fixed inset-0 top-16 overflow-y-auto bg-white lg:hidden">
      <ul class="container py-4">
        <li class="border-b border-ink-line"><RouterLink to="/" class="block py-4 text-[18px] font-semibold text-ink">Home</RouterLink></li>
        <li v-for="item in primaryNav" :key="item.label" class="border-b border-ink-line">
          <RouterLink v-if="!item.menu" :to="item.to" class="block py-4 text-[18px] font-semibold text-ink">{{ item.label }}</RouterLink>
          <template v-else>
            <button
              type="button"
              class="flex w-full items-center justify-between py-4 text-left text-[18px] font-semibold text-ink"
              :aria-expanded="mobileGroup === item.label"
              @click="mobileGroup = mobileGroup === item.label ? null : item.label"
            >
              {{ item.label }}<ChevronDown :size="20" class="transition-transform" :class="mobileGroup === item.label ? 'rotate-180' : ''" />
            </button>
            <ul v-if="mobileGroup === item.label" class="pb-4">
              <li><RouterLink :to="item.menu.intro.to" class="block py-2 text-[15px] font-semibold text-ink">{{ item.menu.intro.cta }}</RouterLink></li>
              <li v-for="l in item.menu.links" :key="l.to"><RouterLink :to="l.to" class="block py-2 text-[15px] text-ink-2">{{ l.label }}</RouterLink></li>
            </ul>
          </template>
        </li>
        <li class="pt-6"><RouterLink to="/partnerships" class="btn-primary w-full">Partner With Us</RouterLink></li>
        <li class="pt-3"><a :href="ZENERLINK_URL" class="btn-outline w-full" target="_blank" rel="noopener">Buy electricity on Zenerlink</a></li>
      </ul>
    </div>
  </header>
</template>
