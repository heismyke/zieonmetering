// Single source of truth for page metadata. Used at runtime (router hook) and
// at build time (vite.config.ts) to pre-render each route's <head>.
import { products, findProduct, type Product } from "../data/products";
import { solutions, findSolution, type Solution } from "../data/solutions";

export const SITE = {
  name: "Zieon Metering",
  legalName: "Zieon Metering Technologies Ltd",
  alternateNames: ["Zieon Metering Technologies", "Zieon Metering Technologies Ltd", "Zieon meters"],
  // Override per environment with VITE_SITE_URL (no trailing slash)
  url: "https://www.zieonmetering.com",
  locale: "en_NG",
  image: "/og/default.jpg",
  logo: "/brand/icon-512.png",
};

export interface PageMeta {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
}

const staticPages: Record<string, PageMeta> = {
  "/": {
    title: "Intelligent Metering. Smarter Energy.",
    description:
      "Zieon Metering develops smart electricity meters, smart transformers and connected energy technology for homes, businesses and energy providers across Africa.",
  },
  "/about": {
    title: "About Us",
    description:
      "Zieon Metering is an energy technology company, part of Zieon Energies, modernising how electricity is measured, monitored and managed across Africa.",
  },
  "/products": {
    title: "Smart Meters and Smart Transformers",
    description:
      "Smart transformers, single- and three-phase smart meters, prepaid, solar and mini-grid meters, customer interface units and IoT gateways in development at Zieon Metering.",
  },
  "/solutions": {
    title: "Metering Solutions",
    description:
      "Smart metering for estates, commercial buildings, industrial sites, distribution companies, solar and mini-grid operators and property developers.",
  },
  "/technology": {
    title: "Technology",
    description:
      "The proposed Zieon smart metering architecture: IoT devices, advanced metering infrastructure, secure communication and cloud energy management with Zenerlink.",
  },
  "/zenerlink": {
    title: "Zenerlink: the connection between people and energy",
    description:
      "Zenerlink connects smart electricity meters with consumers, businesses and energy providers: buy units, track usage and manage meters from one platform.",
  },
  "/partnerships": {
    title: "Partner With Us",
    description:
      "Property developers, distribution companies, solar and mini-grid operators, manufacturers and technology partners: work with Zieon Metering.",
  },
  "/contact": {
    title: "Contact Us",
    description: "Send Zieon Metering an enquiry about products, solutions or partnerships.",
  },
  "/privacy": { title: "Privacy Policy", description: "How Zieon Metering handles the information you share with us." },
  "/terms": { title: "Terms and Conditions", description: "The terms for using the Zieon Metering website." },
};

// Trim to a search-snippet length on a word boundary
function clamp(text: string, max: number) {
  if (text.length <= max) return text;
  return text.slice(0, max - 1).replace(/[\s,—-]+\S*$/, "") + "…";
}

function productMeta(p: Product, siteUrl: string): PageMeta {
  const url = `${siteUrl}/products/${p.slug}`;
  return {
    title: p.name,
    description: clamp(`${p.short} ${p.overview}`, 160),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: p.name,
        description: p.overview,
        brand: { "@type": "Brand", name: "Zieon" },
        manufacturer: { "@id": `${siteUrl}/#organization` },
        url,
        ...(p.image ? { image: `${siteUrl}${p.image.src}` } : {}),
      },
      breadcrumbs(siteUrl, [["Products", "/products"], [p.name, `/products/${p.slug}`]]),
    ],
  };
}

function solutionMeta(s: Solution, siteUrl: string): PageMeta {
  return {
    title: `${s.name} | Solutions`,
    description: clamp(`${s.short} ${s.intro}`, 160),
    jsonLd: [breadcrumbs(siteUrl, [["Solutions", "/solutions"], [s.name, `/solutions/${s.slug}`]])],
  };
}

function breadcrumbs(siteUrl: string, trail: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
}

export const notFoundMeta: PageMeta = {
  title: "Page not found",
  description: "The page you're looking for doesn't exist.",
  noindex: true,
};

export function metaForPath(path: string, siteUrl = SITE.url): PageMeta {
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (staticPages[clean]) return staticPages[clean];
  const p = clean.match(/^\/products\/([^/]+)$/);
  const product = p ? findProduct(p[1]!) : undefined;
  if (product) return productMeta(product, siteUrl);
  const so = clean.match(/^\/solutions\/([^/]+)$/);
  const solution = so ? findSolution(so[1]!) : undefined;
  return solution ? solutionMeta(solution, siteUrl) : notFoundMeta;
}

/** Every indexable route, for the sitemap and build-time pre-rendering. */
export function indexablePaths(): string[] {
  return [
    ...Object.keys(staticPages),
    ...products.map((p) => `/products/${p.slug}`),
    ...solutions.map((s) => `/solutions/${s.slug}`),
  ];
}

const sitelinks = [
  { name: "Products", path: "/products" },
  { name: "Smart Transformers", path: "/products/smart-transformers" },
  { name: "Solutions", path: "/solutions" },
  { name: "Zenerlink", path: "/zenerlink" },
  { name: "Partner With Us", path: "/partnerships" },
  { name: "Contact Us", path: "/contact" },
];

export function siteJsonLd(siteUrl = SITE.url): Record<string, unknown>[] {
  const org = `${siteUrl}/#organization`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": org,
      name: SITE.name,
      legalName: SITE.legalName,
      alternateName: SITE.alternateNames,
      description:
        "Zieon Metering, a Zieon Energies company, develops smart electricity meters, smart transformers and connected energy technology for Africa.",
      url: siteUrl,
      logo: { "@type": "ImageObject", url: `${siteUrl}${SITE.logo}`, width: 512, height: 512 },
      image: `${siteUrl}${SITE.image}`,
      areaServed: { "@type": "Place", name: "Africa" },
      parentOrganization: { "@type": "Organization", name: "Zieon Energies", url: "https://www.zieonenergies.com" },
      knowsAbout: ["Smart electricity meters", "Smart transformers", "Prepaid metering", "Advanced metering infrastructure", "IoT"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: SITE.name,
      alternateName: SITE.alternateNames,
      url: `${siteUrl}/`,
      inLanguage: "en-NG",
      publisher: { "@id": org },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Main sections",
      itemListElement: sitelinks.map((l, i) => ({
        "@type": "SiteNavigationElement",
        position: i + 1,
        name: l.name,
        url: `${siteUrl}${l.path}`,
      })),
    },
  ];
}

export function fullTitle(meta: PageMeta) {
  return `${meta.title} | ${SITE.name}`;
}
