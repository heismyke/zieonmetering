<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { ArrowUpRight, Menu, X } from "lucide-vue-next";
import { primaryNav, type NavItem } from "../../data/navigation";
import { ZENERLINK_URL } from "../../data/company";

// overlay: sit transparent over a full-bleed image until the page scrolls
const props = defineProps<{ overlay?: boolean }>();

const route = useRoute();
const openMenu = ref<string | null>(null);
const mobileOpen = ref(false);
const scrolled = ref(false);
let closeTimer: number | undefined;

const clear = computed(() => props.overlay && !scrolled.value && !openMenu.value && !mobileOpen.value);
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
const onScroll = () => (scrolled.value = window.scrollY > 24);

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
    <div class="relative z-10 transition-colors duration-300" :class="clear ? 'bg-transparent text-white' : 'border-b border-black/[0.07] bg-white/95 text-ink backdrop-blur'">
      <nav class="flex h-[68px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-12" aria-label="Main">
        <RouterLink to="/" class="flex items-center gap-3" aria-label="Zieon Metering home">
          <img :src="clear ? '/brand/mark-white.svg' : '/brand/mark.svg'" alt="" class="h-7 w-7" width="28" height="28" />
          <span class="text-[13px] font-medium tracking-[0.18em]">ZIEON METERING</span>
        </RouterLink>

        <ul class="hidden items-center gap-9 lg:flex xl:gap-12">
          <li v-for="item in primaryNav" :key="item.label" @mouseenter="item.menu ? hoverOpen(item.label) : hoverClose()">
            <RouterLink
              v-if="!item.menu"
              :to="item.to"
              class="text-[13px] tracking-[0.08em] transition-opacity hover:opacity-100"
              :class="isActive(item) ? 'opacity-100 underline underline-offset-[6px]' : 'opacity-80'"
            >{{ item.label.toUpperCase() }}</RouterLink>
            <button
              v-else
              type="button"
              class="text-[13px] tracking-[0.08em] transition-opacity hover:opacity-100"
              :class="isActive(item) || openMenu === item.label ? 'opacity-100 underline underline-offset-[6px]' : 'opacity-80'"
              :aria-expanded="openMenu === item.label"
              :aria-controls="`menu-${item.label}`"
              @click="openMenu = openMenu === item.label ? null : item.label"
              @focus="hoverOpen(item.label)"
            >{{ item.label.toUpperCase() }}</button>
          </li>
        </ul>

        <button
          type="button"
          class="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-menu"
          :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="24" :stroke-width="1.5" />
          <Menu v-else :size="24" :stroke-width="1.5" />
        </button>
      </nav>
    </div>

    <!-- Dropdown -->
    <Transition enter-active-class="transition duration-200" enter-from-class="opacity-0" leave-active-class="transition duration-100" leave-to-class="opacity-0">
      <div v-if="openMenu" class="absolute inset-x-0 hidden border-b border-black/[0.07] bg-white lg:block" @mouseenter="hoverOpen(openMenu)">
        <template v-for="item in primaryNav" :key="item.label">
          <div v-if="item.menu && openMenu === item.label" :id="`menu-${item.label}`" class="grid grid-cols-[1fr_320px] gap-16 px-12 pb-12 pt-8">
            <ul class="grid grid-cols-2 content-start gap-x-16">
              <li v-for="l in item.menu.links" :key="l.to" class="border-b border-black/[0.07]">
                <RouterLink :to="l.to" class="flex items-baseline justify-between gap-6 py-4">
                  <span class="font-display text-[20px] tracking-[-0.01em] text-ink">{{ l.label }}</span>
                  <span class="hidden text-[13px] text-ink-3 xl:block">{{ l.text }}</span>
                </RouterLink>
              </li>
              <li class="pt-6"><RouterLink :to="item.menu.intro.to" class="text-[13px] tracking-[0.08em] text-ink underline underline-offset-[6px]">{{ item.menu.intro.cta.toUpperCase() }}</RouterLink></li>
            </ul>
            <RouterLink :to="item.menu.feature.to" class="block">
              <img :src="item.menu.feature.image" alt="" class="aspect-[4/3] w-full object-cover" :class="item.label === 'Solutions' ? 'grayscale' : ''" loading="lazy" />
              <p class="mt-3 text-[14px] text-ink">{{ item.menu.feature.title }}</p>
            </RouterLink>
          </div>
        </template>
      </div>
    </Transition>

    <!-- Mobile menu -->
    <div v-if="mobileOpen" id="mobile-menu" class="fixed inset-0 top-[68px] overflow-y-auto bg-white px-5 pb-12 pt-6 text-ink sm:px-8 lg:hidden">
      <ul>
        <li><RouterLink to="/" class="block border-b border-black/[0.07] py-4 font-display text-[28px]">Home</RouterLink></li>
        <li v-for="item in primaryNav" :key="item.label">
          <RouterLink :to="item.to" class="block border-b border-black/[0.07] py-4 font-display text-[28px]">{{ item.label }}</RouterLink>
        </li>
      </ul>
      <a :href="ZENERLINK_URL" target="_blank" rel="noopener" class="mt-8 inline-flex items-center gap-2 text-[13px] tracking-[0.08em]">BUY ELECTRICITY ON ZENERLINK <ArrowUpRight :size="15" /></a>
    </div>
  </header>
</template>
