<script setup lang="ts">
// A conceptual Zenerlink provider dashboard, drawn in HTML so it stays sharp.
// Every figure is sample data.
const days = [62, 58, 71, 66, 80, 77, 92, 88, 84, 96, 90, 102, 98, 110];
const max = Math.max(...days);
const pts = days.map((v, i) => `${(i / (days.length - 1)) * 100},${100 - (v / max) * 82}`).join(" ");
const meters = [
  ["Block A · Unit 4", "Online", "12.4 kWh"],
  ["Block B · Unit 9", "Online", "9.8 kWh"],
  ["Transformer T-02", "Load 71%", "—"],
  ["Block C · Unit 1", "Low credit", "2.1 kWh"],
];
</script>

<template>
  <div class="overflow-hidden rounded-[18px] border border-black/[0.08] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.12)]" aria-hidden="true">
    <div class="flex items-center gap-1.5 border-b border-black/[0.06] bg-[#FAFAFA] px-4 py-2.5">
      <span class="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" /><span class="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" /><span class="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
      <span class="mx-auto rounded-md bg-black/[0.04] px-12 py-0.5 text-[10px] text-ink-4">dashboard.zenerlink.com</span>
    </div>
    <div class="grid text-[10px] sm:grid-cols-[150px_1fr] sm:text-[11px]">
      <aside class="hidden space-y-1 border-r sm:block border-black/[0.06] bg-[#FBFBFC] p-3">
        <p class="mb-3 font-bold tracking-[0.14em] text-ink">ZENERLINK</p>
        <p v-for="(l, i) in ['Overview', 'Meters', 'Transformers', 'Customers', 'Payments', 'Alerts']" :key="l" class="rounded-md px-2 py-1.5" :class="i === 0 ? 'bg-green-soft font-semibold text-green-ink' : 'text-ink-3'">{{ l }}</p>
      </aside>
      <div class="p-4">
        <div class="flex items-baseline justify-between">
          <p class="text-[13px] font-semibold text-ink sm:text-[15px]">Gwarinpa Estate</p>
          <p class="text-ink-4">Last 14 days</p>
        </div>
        <div class="mt-3 grid grid-cols-3 gap-2">
          <div v-for="k in [['Meters online', '248 / 252'], ['Energy today', '1.92 MWh'], ['Open alerts', '3']]" :key="k[0]" class="rounded-lg border border-black/[0.06] p-2.5">
            <p class="text-ink-4">{{ k[0] }}</p>
            <p class="mt-0.5 text-[14px] font-semibold text-ink sm:text-[16px]">{{ k[1] }}</p>
          </div>
        </div>
        <div class="mt-3 rounded-lg border border-black/[0.06] p-3">
          <p class="text-ink-3">Consumption</p>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="mt-2 h-20 w-full sm:h-24">
            <polygon :points="`0,100 ${pts} 100,100`" fill="#00B876" fill-opacity="0.12" />
            <polyline :points="pts" fill="none" stroke="#00B876" stroke-width="1.6" vector-effect="non-scaling-stroke" />
          </svg>
        </div>
        <div class="mt-3 divide-y divide-black/[0.05] rounded-lg border border-black/[0.06]">
          <div v-for="m in meters" :key="m[0]" class="flex items-center justify-between px-3 py-1.5">
            <span class="text-ink-2">{{ m[0] }}</span>
            <span class="flex items-center gap-1.5 text-ink-3">
              <span class="h-1.5 w-1.5 rounded-full" :class="m[1] === 'Low credit' ? 'bg-[#F5A623]' : 'bg-green'" />{{ m[1] }}
            </span>
            <span class="w-14 text-right font-medium text-ink">{{ m[2] }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
