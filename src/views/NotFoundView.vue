<script setup lang="ts">
import { RouterLink } from "vue-router";
import SiteLayout from "../components/site/SiteLayout.vue";
</script>

<template>
  <SiteLayout>
    <section class="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p class="kicker justify-center">Error 404</p>
      <h1 class="display mt-4">This page isn't here.</h1>
      <p class="lead mt-5 max-w-md">It may have moved, or the link may be wrong.</p>
      <div class="mt-9 flex flex-wrap justify-center gap-4">
        <RouterLink to="/" class="btn-navy">Go to the home page</RouterLink>
        <RouterLink to="/products" class="btn-outline">See our products</RouterLink>
      </div>
    </section>
  </SiteLayout>
</template>
