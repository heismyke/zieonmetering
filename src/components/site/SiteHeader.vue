<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { ChevronDown, Menu, X } from "lucide-vue-next";
import BrandLogo from "./BrandLogo.vue";
import { primaryNav, type NavItem } from "../../data/navigation";

const route = useRoute();
const openMenu = ref<string | null>(null); // desktop dropdown
const mobileOpen = ref(false);
const mobileGroup = ref<string | null>(null);
const scrolled = ref(false);
let closeTimer: number | undefined;

const isActive = (item: NavItem) => (item.to === "/" ? route.path === "/" : route.path.startsWith(item.to));

function hoverOpen(label: string) {
  window.clearTimeout(closeTimer);
  openMenu.value = label;
}
function hoverClose() {
  window.clearTimeout(closeTimer);
  closeTimer = window.setTimeout(() => (openMenu.value = null), 120);
}
const onKey = (e: KeyboardEvent) => {
  if (e.key === "Escape") {
    openMenu.value = null;
    mobileOpen.value = false;
  }
};
const onScroll = () => (scrolled.value = window.scrollY > 4);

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
    <div
      class="relative z-10 border-b backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300"
      :class="scrolled || openMenu || mobileOpen ? 'border-black/[0.08] bg-white/[0.86]' : 'border-transparent bg-white/70'"
    >
      <nav class="container flex h-[52px] items-center justify-between gap-6" aria-label="Main">
        <BrandLogo />

        <ul class="hidden items-center gap-7 lg:flex">
          <li v-for="item in primaryNav" :key="item.label" @mouseenter="item.menu ? hoverOpen(item.label) : hoverClose()">
            <RouterLink
              v-if="!item.menu"
              :to="item.to"
              class="text-[13px] transition-colors hover:text-ink"
              :class="isActive(item) ? 'text-ink' : 'text-ink-2/80'"
            >{{ item.label }}</RouterLink>
            <button
              v-else
              type="button"
              class="flex items-center gap-1 text-[13px] transition-colors hover:text-ink"
              :class="isActive(item) || openMenu === item.label ? 'text-ink' : 'text-ink-2/80'"
              :aria-expanded="openMenu === item.label"
              :aria-controls="`menu-${item.label}`"
              @click="openMenu = openMenu === item.label ? null : item.label"
              @focus="hoverOpen(item.label)"
            >
              {{ item.label }}
              <ChevronDown :size="12" :stroke-width="2" class="transition-transform" :class="openMenu === item.label ? 'rotate-180' : ''" />
            </button>
          </li>
        </ul>

        <div class="flex items-center gap-3">
          <RouterLink to="/partnerships" class="btn-primary btn-sm hidden sm:inline-flex">Partner With Us</RouterLink>
          <button
            type="button"
            class="-mr-2 grid h-10 w-10 place-items-center lg:hidden"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-menu"
            :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
            @click="mobileOpen = !mobileOpen"
          >
            <X v-if="mobileOpen" :size="20" :stroke-width="1.8" />
            <Menu v-else :size="20" :stroke-width="1.8" />
          </button>
        </div>
      </nav>
    </div>

    <!-- Desktop dropdown panel -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-1 opacity-0"
    >
      <div
        v-if="openMenu"
        class="absolute inset-x-0 top-[52px] hidden border-b border-black/[0.08] bg-white/[0.96] backdrop-blur-xl lg:block"
        @mouseenter="hoverOpen(openMenu)"
      >
        <template v-for="item in primaryNav" :key="item.label">
          <div v-if="item.menu && openMenu === item.label" :id="`menu-${item.label}`" class="container grid grid-cols-[1fr_auto] gap-16 pb-12 pt-9">
            <div>
              <p class="mb-4 text-[12px] text-ink-3">{{ item.menu.title }}</p>
              <ul class="grid grid-flow-col grid-rows-4 gap-x-16 gap-y-2.5">
                <li v-for="l in item.menu.links" :key="l.to">
                  <RouterLink :to="l.to" class="text-[22px] font-semibold tracking-[-0.02em] text-ink hover:text-green-ink">{{ l.label }}</RouterLink>
                </li>
              </ul>
            </div>
            <div class="pt-8">
              <RouterLink :to="item.menu.all.to" class="link text-[14px]">{{ item.menu.all.label }} ›</RouterLink>
            </div>
          </div>
        </template>
      </div>
    </Transition>

    <!-- Mobile menu -->
    <Transition enter-active-class="transition duration-300" enter-from-class="opacity-0" leave-active-class="transition duration-200" leave-to-class="opacity-0">
      <div v-if="mobileOpen" id="mobile-menu" class="fixed inset-0 top-[52px] overflow-y-auto bg-white lg:hidden">
        <ul class="container pb-16 pt-6">
          <li v-for="item in primaryNav" :key="item.label" class="border-b border-black/[0.06]">
            <RouterLink v-if="!item.menu" :to="item.to" class="block py-3.5 text-[26px] font-semibold tracking-[-0.02em]">{{ item.label }}</RouterLink>
            <template v-else>
              <button
                type="button"
                class="flex w-full items-center justify-between py-3.5 text-left text-[26px] font-semibold tracking-[-0.02em]"
                :aria-expanded="mobileGroup === item.label"
                @click="mobileGroup = mobileGroup === item.label ? null : item.label"
              >
                {{ item.label }}
                <ChevronDown :size="20" class="text-ink-3 transition-transform" :class="mobileGroup === item.label ? 'rotate-180' : ''" />
              </button>
              <ul v-if="mobileGroup === item.label" class="pb-4">
                <li><RouterLink :to="item.menu.all.to" class="block py-2 text-[17px] font-medium text-green-ink">{{ item.menu.all.label }}</RouterLink></li>
                <li v-for="l in item.menu.links" :key="l.to">
                  <RouterLink :to="l.to" class="block py-2 text-[17px] text-ink-2">{{ l.label }}</RouterLink>
                </li>
              </ul>
            </template>
          </li>
          <li class="pt-8"><RouterLink to="/partnerships" class="btn-primary w-full">Partner With Us</RouterLink></li>
        </ul>
      </div>
    </Transition>
  </header>
</template>
