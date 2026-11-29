<script setup lang="ts">
// Drawn stand-ins for products that don't have a render yet, in the same
// language as the concept renders: white body, graphite side, dark glass and
// one green status light. Replace with a photo by giving the product an image.
import type { ProductArtKind } from "../../data/products";
defineProps<{ kind: ProductArtKind }>();
</script>

<template>
  <svg viewBox="0 0 400 300" class="h-full w-full" role="img" :aria-label="`Illustration of the ${kind} device`">
    <defs>
      <linearGradient id="pa-body" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#FFFFFF" />
        <stop offset="1" stop-color="#E9EAEE" />
      </linearGradient>
      <linearGradient id="pa-side" x1="0" x2="1">
        <stop offset="0" stop-color="#2B2E35" />
        <stop offset="1" stop-color="#45494F" />
      </linearGradient>
      <linearGradient id="pa-glass" x1="0" x2="1" y1="0" y2="1">
        <stop offset="0" stop-color="#1A1C21" />
        <stop offset="1" stop-color="#050607" />
      </linearGradient>
      <radialGradient id="pa-shadow">
        <stop offset="0" stop-color="#000" stop-opacity="0.18" />
        <stop offset="1" stop-color="#000" stop-opacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx="200" cy="272" rx="140" ry="14" fill="url(#pa-shadow)" />

    <!-- Three-phase meter: wider body, three phase lights -->
    <g v-if="kind === 'three-phase'">
      <rect x="102" y="40" width="22" height="220" rx="16" fill="url(#pa-side)" />
      <rect x="114" y="40" width="186" height="220" rx="20" fill="url(#pa-body)" stroke="#D8DAE0" />
      <rect x="134" y="62" width="146" height="80" rx="12" fill="url(#pa-glass)" />
      <text x="268" y="112" text-anchor="end" font-family="Inter, sans-serif" font-size="26" font-weight="600" fill="#E9FFF6">412.6</text>
      <text x="268" y="128" text-anchor="end" font-family="Inter, sans-serif" font-size="9" fill="#7C8290">kWh · 3φ</text>
      <g v-for="(x, i) in [148, 168, 188]" :key="i">
        <circle :cx="x" cy="164" r="5" fill="#00B876" />
      </g>
      <text x="204" y="168" font-family="Inter, sans-serif" font-size="9" fill="#86868B">L1 L2 L3</text>
      <rect x="134" y="196" width="146" height="46" rx="10" fill="#F1F2F5" stroke="#D8DAE0" />
      <g fill="#C9A24B"><rect v-for="i in 8" :key="i" :x="140 + i * 16" y="214" width="8" height="12" rx="2" /></g>
      <rect x="106" y="90" width="4" height="60" rx="2" fill="#00B876" />
    </g>

    <!-- Prepaid meter: keypad under the display -->
    <g v-else-if="kind === 'prepaid'">
      <rect x="124" y="26" width="22" height="240" rx="16" fill="url(#pa-side)" />
      <rect x="136" y="26" width="150" height="240" rx="20" fill="url(#pa-body)" stroke="#D8DAE0" />
      <rect x="154" y="46" width="114" height="66" rx="12" fill="url(#pa-glass)" />
      <text x="256" y="86" text-anchor="end" font-family="Inter, sans-serif" font-size="22" font-weight="600" fill="#E9FFF6">96.8</text>
      <text x="256" y="100" text-anchor="end" font-family="Inter, sans-serif" font-size="8" fill="#7C8290">kWh credit</text>
      <g>
        <rect v-for="i in 12" :key="i" :x="160 + ((i - 1) % 3) * 36" :y="128 + Math.floor((i - 1) / 3) * 28" width="28" height="20" rx="6" fill="#FFFFFF" stroke="#D8DAE0" />
      </g>
      <rect x="232" y="212" width="28" height="20" rx="6" fill="#00B876" />
      <rect x="128" y="80" width="4" height="64" rx="2" fill="#00B876" />
    </g>

    <!-- Solar / mini-grid meter: meter with a panel behind -->
    <g v-else-if="kind === 'solar'">
      <g transform="translate(176 22) skewX(-12)">
        <rect width="170" height="104" rx="8" fill="#14171D" />
        <g stroke="#2E3440" stroke-width="2">
          <line v-for="i in 4" :key="'v' + i" :x1="i * 34" y1="0" :x2="i * 34" y2="104" />
          <line v-for="i in 2" :key="'h' + i" x1="0" :y1="i * 35" x2="170" :y2="i * 35" />
        </g>
      </g>
      <rect x="256" y="126" width="6" height="40" fill="#9AA0AA" />
      <rect x="86" y="80" width="20" height="186" rx="14" fill="url(#pa-side)" />
      <rect x="96" y="80" width="134" height="186" rx="18" fill="url(#pa-body)" stroke="#D8DAE0" />
      <rect x="112" y="100" width="102" height="58" rx="10" fill="url(#pa-glass)" />
      <text x="204" y="134" text-anchor="end" font-family="Inter, sans-serif" font-size="20" font-weight="600" fill="#E9FFF6">42.5</text>
      <text x="204" y="147" text-anchor="end" font-family="Inter, sans-serif" font-size="8" fill="#7C8290">kWh · solar</text>
      <circle cx="122" cy="178" r="5" fill="#00B876" />
      <text x="134" y="181" font-family="Inter, sans-serif" font-size="9" fill="#86868B">PAYG active</text>
      <rect x="112" y="204" width="102" height="44" rx="10" fill="#F1F2F5" stroke="#D8DAE0" />
    </g>

    <!-- Customer interface unit: a small tabletop display -->
    <g v-else-if="kind === 'ciu'">
      <path d="M120 236 L280 236 L262 196 L138 196 Z" fill="#E3E5EA" />
      <rect x="114" y="58" width="172" height="150" rx="22" fill="url(#pa-body)" stroke="#D8DAE0" />
      <rect x="132" y="76" width="136" height="74" rx="12" fill="url(#pa-glass)" />
      <text x="146" y="98" font-family="Inter, sans-serif" font-size="9" fill="#7C8290">Balance</text>
      <text x="146" y="126" font-family="Inter, sans-serif" font-size="24" font-weight="600" fill="#E9FFF6">28.4 kWh</text>
      <rect x="146" y="136" width="108" height="4" rx="2" fill="#23262C" />
      <rect x="146" y="136" width="70" height="4" rx="2" fill="#00B876" />
      <g>
        <rect v-for="i in 4" :key="i" :x="132 + (i - 1) * 36" y="164" width="28" height="24" rx="7" fill="#FFFFFF" stroke="#D8DAE0" />
      </g>
      <circle cx="270" cy="176" r="6" fill="#00B876" />
    </g>

    <!-- IoT gateway: a box with an antenna and signal arcs -->
    <g v-else-if="kind === 'gateway'">
      <g fill="none" stroke="#00B876" stroke-width="3" stroke-linecap="round">
        <path d="M232 58 a22 22 0 0 1 0 32" opacity="0.9" />
        <path d="M244 46 a40 40 0 0 1 0 56" opacity="0.55" />
        <path d="M256 34 a58 58 0 0 1 0 80" opacity="0.3" />
      </g>
      <rect x="212" y="44" width="8" height="80" rx="4" fill="#2B2E35" />
      <circle cx="216" cy="44" r="7" fill="#2B2E35" />
      <rect x="112" y="118" width="22" height="146" rx="14" fill="url(#pa-side)" />
      <rect x="124" y="118" width="164" height="146" rx="20" fill="url(#pa-body)" stroke="#D8DAE0" />
      <rect x="144" y="140" width="124" height="10" rx="5" fill="#ECEEF2" />
      <g>
        <circle v-for="i in 4" :key="i" :cx="152 + (i - 1) * 20" cy="176" r="5" :fill="i < 4 ? '#00B876' : '#C9CCD3'" />
      </g>
      <g stroke="#D8DAE0" stroke-width="2"><line v-for="i in 5" :key="i" :x1="148 + (i - 1) * 26" y1="210" :x2="148 + (i - 1) * 26" y2="244" /></g>
    </g>
  </svg>
</template>
