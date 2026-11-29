import { createRouter, createWebHistory } from "vue-router";
import type { RouteRecordRaw } from "vue-router";
import { legacyProductSlugs } from "../data/products";

const productRedirect = (slug: string) => {
  const s = legacyProductSlugs[slug] ?? slug;
  return ["smart-plugs", "home-batteries", "solar-kits"].includes(s) ? "/products" : `/products/${s}`;
};

const routes: RouteRecordRaw[] = [
  { path: "/", name: "Home", component: () => import("../views/HomeView.vue") },
  { path: "/about", name: "About", component: () => import("../views/AboutView.vue") },
  { path: "/products", name: "Products", component: () => import("../views/ProductsView.vue") },
  {
    path: "/products/:slug",
    name: "ProductDetail",
    component: () => import("../views/ProductDetailView.vue"),
    props: true,
    beforeEnter: (to) => {
      const slug = String(to.params.slug);
      if (legacyProductSlugs[slug] || ["smart-plugs", "home-batteries", "solar-kits"].includes(slug)) return productRedirect(slug);
    },
  },
  // Links from the previous site and the Zieon Energies redirects
  { path: "/product", redirect: "/products" },
  { path: "/product/:slug", redirect: (to) => productRedirect(String(to.params.slug)) },
  { path: "/support", redirect: "/contact" },
  { path: "/solutions", name: "Solutions", component: () => import("../views/SolutionsView.vue") },
  { path: "/solutions/:slug", name: "SolutionDetail", component: () => import("../views/SolutionDetailView.vue"), props: true },
  { path: "/technology", name: "Technology", component: () => import("../views/TechnologyView.vue") },
  { path: "/zenerlink", name: "Zenerlink", component: () => import("../views/ZenerlinkView.vue") },
  { path: "/partnerships", name: "Partnerships", component: () => import("../views/PartnershipsView.vue") },
  { path: "/contact", name: "Contact", component: () => import("../views/ContactView.vue") },
  { path: "/privacy", name: "Privacy", component: () => import("../views/LegalView.vue"), props: { page: "privacy" } },
  { path: "/terms", name: "Terms", component: () => import("../views/LegalView.vue"), props: { page: "terms" } },
  { path: "/:pathMatch(.*)*", name: "NotFound", component: () => import("../views/NotFoundView.vue") },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    // Leave room for the 52px fixed header when jumping to an anchor
    if (to.hash) return { el: to.hash, top: 72, behavior: "smooth" };
    return { top: 0 };
  },
});

export default router;
