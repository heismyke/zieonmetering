<script setup lang="ts">
// How the ecosystem is meant to fit together. Hover or focus a part to read
// about it; dashes along the links show data moving. This is the intended
// architecture, not a claim that every link is live today.
import { computed, ref } from "vue";
import { ecosystem } from "../../data/technology";
import Icon, { type IconName } from "./Icon.vue";

const icons: Record<string, IconName> = {
  meters: "Gauge",
  network: "Radio",
  cloud: "Cloud",
  app: "Smartphone",
  dashboard: "LayoutDashboard",
  providers: "Landmark",
};
// Positions on a 1000 x 440 canvas
const pos: Record<string, [number, number]> = {
  meters: [110, 220],
  network: [330, 220],
  cloud: [560, 220],
  app: [850, 80],
  dashboard: [850, 220],
  providers: [850, 360],
};
const links: [string, string][] = [
  ["meters", "network"],
  ["network", "cloud"],
  ["cloud", "app"],
  ["cloud", "dashboard"],
  ["cloud", "providers"],
];
const active = ref("cloud");
const current = computed(() => ecosystem.find((n) => n.id === active.value)!);
const path = ([a, b]: [string, string]) => {
  const [x1, y1] = pos[a]!;
  const [x2, y2] = pos[b]!;
  const mx = (x1 + x2) / 2;
  return `M${x1 + 62} ${y1} C${mx} ${y1}, ${mx} ${y2}, ${x2 - 62} ${y2}`;
};
const lit = (l: [string, string]) => l.includes(active.value);
</script>

<template>
  <div>
    <!-- Desktop and tablet -->
    <div class="relative hidden md:block">
      <svg viewBox="0 0 1000 440" class="w-full" role="img" aria-label="Diagram of the Zieon and Zenerlink ecosystem">
        <g fill="none" stroke-linecap="round">
          <path v-for="l in links" :key="l.join()" :d="path(l)" :stroke="lit(l) ? '#00B876' : '#D2D2D7'" stroke-width="2" class="transition-colors duration-300" />
          <path
            v-for="l in links"
            :key="'f' + l.join()"
            :d="path(l)"
            stroke="#00B876"
            stroke-width="2"
            stroke-dasharray="2 22"
            class="animate-flow"
            :opacity="lit(l) ? 1 : 0.35"
          />
        </g>
      </svg>
      <button
        v-for="n in ecosystem"
        :key="n.id"
        type="button"
        class="group absolute flex w-[13%] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center"
        :style="{ left: `${(pos[n.id]![0] / 1000) * 100}%`, top: `${(pos[n.id]![1] / 440) * 100}%` }"
        :aria-pressed="active === n.id"
        @mouseenter="active = n.id"
        @focus="active = n.id"
        @click="active = n.id"
      >
        <span
          class="grid h-[clamp(52px,6vw,72px)] w-[clamp(52px,6vw,72px)] place-items-center rounded-[22px] border bg-white transition-all duration-300"
          :class="active === n.id ? 'border-green text-green-ink shadow-[0_10px_30px_rgba(0,184,118,0.22)]' : 'border-ink-line text-ink-2 group-hover:border-ink-3'"
        >
          <Icon :name="icons[n.id]!" :size="26" />
        </span>
        <span class="text-[13px] font-medium leading-tight" :class="active === n.id ? 'text-ink' : 'text-ink-3'">{{ n.label }}</span>
      </button>
    </div>
    <p class="mx-auto mt-8 hidden min-h-[3em] max-w-xl text-center text-[17px] text-ink-2 md:block" aria-live="polite">
      <span class="font-semibold text-ink">{{ current.label }}.</span> {{ current.text }}
    </p>

    <!-- Phones: the same flow, top to bottom -->
    <ol class="relative space-y-7 border-l border-ink-line pl-7 md:hidden">
      <li v-for="n in ecosystem" :key="n.id" class="relative">
        <span class="absolute -left-[42px] top-0 grid h-7 w-7 place-items-center rounded-full border border-green bg-white text-green-ink">
          <Icon :name="icons[n.id]!" :size="15" />
        </span>
        <p class="text-[17px] font-semibold">{{ n.label }}</p>
        <p class="body-2 mt-0.5">{{ n.text }}</p>
      </li>
    </ol>
    <p class="concept-note mt-8 text-center">The intended system architecture. Not every connection shown is in service today.</p>
  </div>
</template>
