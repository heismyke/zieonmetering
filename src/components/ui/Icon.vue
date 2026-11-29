<script setup lang="ts">
// Draws an icon named in the data files, so data stays free of components.
import { computed } from "vue";
import {
  Building2, Factory, House, Landmark, Sun, HardHat, Radio, Network, CreditCard, Gauge, ChartLine, ShieldCheck, Cloud, Wallet,
  Smartphone, LayoutDashboard, Bell, Layers, Activity, Handshake, Cpu, Truck, Lightbulb, Eye, Target, Leaf, Users, Boxes,
  Zap, Tablet, Router,
} from "lucide-vue-next";

const icons = {
  Building2, Factory, House, Landmark, Sun, HardHat, Radio, Network, CreditCard, Gauge, ChartLine, ShieldCheck, Cloud, Wallet,
  Smartphone, LayoutDashboard, Bell, Layers, Activity, Handshake, Cpu, Truck, Lightbulb, Eye, Target, Leaf, Users, Boxes,
  Zap, Tablet, Router,
};
export type IconName = keyof typeof icons;

const props = defineProps<{ name: IconName; size?: number; stroke?: number }>();
const comp = computed(() => icons[props.name]);
</script>

<template>
  <component :is="comp" :size="size ?? 24" :stroke-width="stroke ?? 1.6" aria-hidden="true" />
</template>
