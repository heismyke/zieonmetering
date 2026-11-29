<script setup lang="ts">
// One form for partnership and contact enquiries. It validates in the
// browser, keeps simple spam out (a hidden field bots fill in, and a minimum
// time on the page), and only says "sent" when the server confirms it.
import { computed, onMounted, reactive, ref } from "vue";
import { CircleCheck, LoaderCircle, TriangleAlert } from "lucide-vue-next";
import { sendEnquiry, type EnquiryKind } from "../../services/enquiry";
import { COMPANY } from "../../data/company";
import { products } from "../../data/products";

const props = withDefaults(defineProps<{ kind: EnquiryKind; initialTopic?: string; initialProduct?: string; compact?: boolean }>(), {
  initialTopic: "",
  initialProduct: "",
});

const partnerCategories = [
  "Property developer",
  "Electricity distribution company",
  "Solar installation company",
  "Mini-grid operator",
  "Hardware manufacturer",
  "Meter distributor",
  "Technology partner",
  "Government or institution",
  "Other",
];
const contactTopics = ["Product information", "Request a quotation", "Solutions for my organisation", "Zenerlink", "Media or press", "Something else"];

const isPartner = computed(() => props.kind === "partnership");

const f = reactive({
  name: "",
  company: "",
  email: "",
  phone: "",
  country: "Nigeria",
  category: isPartner.value ? "" : props.initialTopic || contactTopics[0]!,
  product: props.initialProduct,
  message: "",
  website: "", // honeypot: hidden from people
});
const touched = reactive<Record<string, boolean>>({});
const state = ref<"idle" | "sending" | "sent" | "error">("idle");
const errorText = ref("");
const notConfigured = ref(false);
const copied = ref(false);
let openedAt = 0;
onMounted(() => (openedAt = Date.now()));

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
const errors = computed(() => {
  const e: Record<string, string> = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (!emailOk(f.email)) e.email = isPartner.value ? "Enter a valid business email." : "Enter a valid email address.";
  if (isPartner.value && f.company.trim().length < 2) e.company = "Enter your company name.";
  if (isPartner.value && !f.category) e.category = "Choose a partnership category.";
  if (f.phone && !/^[+\d][\d\s()-]{6,}$/.test(f.phone.trim())) e.phone = "Enter a valid phone number, or leave it empty.";
  if (f.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  return e;
});
const show = (k: string) => touched[k] && errors.value[k];

const summary = computed(() =>
  [
    `Name: ${f.name}`,
    f.company && `Company: ${f.company}`,
    `Email: ${f.email}`,
    f.phone && `Phone: ${f.phone}`,
    f.country && `Country: ${f.country}`,
    f.category && `${isPartner.value ? "Partnership" : "Topic"}: ${f.category}`,
    f.product && `Product: ${products.find((p) => p.slug === f.product)?.name ?? f.product}`,
    "",
    f.message,
  ]
    .filter((l): l is string => typeof l === "string" && l !== "")
    .join("\n"),
);
const mailto = computed(() =>
  COMPANY.email
    ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(`${isPartner.value ? "Partnership" : "Enquiry"} from ${f.name}`)}&body=${encodeURIComponent(summary.value)}`
    : "",
);

async function submit() {
  for (const k of ["name", "company", "email", "phone", "category", "message"]) touched[k] = true;
  if (Object.keys(errors.value).length) {
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    return;
  }
  // Bots fill the hidden field or submit instantly
  if (f.website || Date.now() - openedAt < 2500) {
    state.value = "error";
    errorText.value = "Something went wrong. Please wait a moment and try again.";
    return;
  }
  state.value = "sending";
  const { website: _hp, ...fields } = f;
  const r = await sendEnquiry({ kind: f.product && !isPartner.value ? "product" : props.kind, fields: { ...fields } });
  if (r.ok) {
    state.value = "sent";
    return;
  }
  state.value = "error";
  notConfigured.value = r.reason === "not-configured";
  errorText.value = r.message;
}

async function copy() {
  try {
    await navigator.clipboard.writeText(summary.value);
    copied.value = true;
  } catch {
    copied.value = false;
  }
}
</script>

<template>
  <div>
    <div v-if="state === 'sent'" class="flex flex-col items-start py-10" role="status">
      <CircleCheck :size="40" :stroke-width="1.5" class="text-green" />
      <p class="title-3 mt-5">Thank you, {{ f.name.split(" ")[0] }}.</p>
      <p class="small mt-2 max-w-md">Your message reached our team. We'll reply to {{ f.email }}.</p>
    </div>

    <form v-else novalidate class="grid gap-5 sm:grid-cols-2" @submit.prevent="submit">
      <div>
        <label :for="`${kind}-name`" class="field-label">Full name</label>
        <input :id="`${kind}-name`" v-model="f.name" class="field" autocomplete="name" :aria-invalid="!!show('name')" :aria-describedby="`${kind}-name-e`" @blur="touched.name = true" />
        <p v-if="show('name')" :id="`${kind}-name-e`" class="field-error">{{ errors.name }}</p>
      </div>
      <div>
        <label :for="`${kind}-company`" class="field-label">{{ isPartner ? "Company name" : "Organisation (optional)" }}</label>
        <input :id="`${kind}-company`" v-model="f.company" class="field" autocomplete="organization" :aria-invalid="!!show('company')" @blur="touched.company = true" />
        <p v-if="show('company')" class="field-error">{{ errors.company }}</p>
      </div>
      <div>
        <label :for="`${kind}-email`" class="field-label">{{ isPartner ? "Business email" : "Email" }}</label>
        <input :id="`${kind}-email`" v-model="f.email" type="email" class="field" autocomplete="email" inputmode="email" :aria-invalid="!!show('email')" @blur="touched.email = true" />
        <p v-if="show('email')" class="field-error">{{ errors.email }}</p>
      </div>
      <div>
        <label :for="`${kind}-phone`" class="field-label">Phone number (optional)</label>
        <input :id="`${kind}-phone`" v-model="f.phone" type="tel" class="field" autocomplete="tel" placeholder="+234" :aria-invalid="!!show('phone')" @blur="touched.phone = true" />
        <p v-if="show('phone')" class="field-error">{{ errors.phone }}</p>
      </div>
      <div>
        <label :for="`${kind}-country`" class="field-label">Country</label>
        <input :id="`${kind}-country`" v-model="f.country" class="field" autocomplete="country-name" />
      </div>
      <div>
        <label :for="`${kind}-category`" class="field-label">{{ isPartner ? "Partnership category" : "Topic" }}</label>
        <select :id="`${kind}-category`" v-model="f.category" class="field" :aria-invalid="!!show('category')" @blur="touched.category = true">
          <option v-if="isPartner" value="" disabled>Choose one</option>
          <option v-for="c in isPartner ? partnerCategories : contactTopics" :key="c">{{ c }}</option>
        </select>
        <p v-if="show('category')" class="field-error">{{ errors.category }}</p>
      </div>
      <div v-if="!isPartner && !compact" class="sm:col-span-2">
        <label :for="`${kind}-product`" class="field-label">Product (optional)</label>
        <select :id="`${kind}-product`" v-model="f.product" class="field">
          <option value="">None in particular</option>
          <option v-for="p in products" :key="p.slug" :value="p.slug">{{ p.name }}</option>
        </select>
      </div>
      <div class="sm:col-span-2">
        <label :for="`${kind}-message`" class="field-label">Message</label>
        <textarea :id="`${kind}-message`" v-model="f.message" rows="5" class="field resize-y" :aria-invalid="!!show('message')" @blur="touched.message = true" />
        <p v-if="show('message')" class="field-error">{{ errors.message }}</p>
      </div>
      <!-- Honeypot: people never see or fill this -->
      <div class="hidden" aria-hidden="true">
        <label :for="`${kind}-website`">Website</label>
        <input :id="`${kind}-website`" v-model="f.website" tabindex="-1" autocomplete="off" />
      </div>

      <div v-if="state === 'error'" class="sm:col-span-2 border-l-[3px] border-[#B25000] bg-mist p-5" role="alert">
        <p class="flex items-start gap-2 text-[15px] text-ink">
          <TriangleAlert :size="18" class="mt-0.5 shrink-0 text-[#B25000]" />{{ errorText }}
        </p>
        <div v-if="notConfigured" class="mt-3 flex flex-wrap gap-3">
          <a v-if="mailto" :href="mailto" class="btn-navy btn-sm">Send it by email instead</a>
          <button type="button" class="btn-outline btn-sm" @click="copy">{{ copied ? "Copied" : "Copy your message" }}</button>
        </div>
      </div>

      <div class="sm:col-span-2 flex flex-wrap items-center gap-4">
        <button type="submit" class="btn-navy min-w-[180px]" :disabled="state === 'sending'">
          <LoaderCircle v-if="state === 'sending'" :size="16" class="animate-spin" />
          {{ state === "sending" ? "Sending…" : isPartner ? "Send partnership enquiry" : "Send enquiry" }}
        </button>
        <p class="text-[12px] text-ink-4">We use your details only to reply. See our <RouterLink to="/privacy" class="underline">Privacy Policy</RouterLink>.</p>
      </div>
    </form>
  </div>
</template>
