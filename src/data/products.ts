// The product catalogue. Everything here is in development: no product is on
// sale yet and no specification is published until official datasheets exist.
// To use a real photograph, put it in public/images/products/ and point
// `image.src` at it with `concept: false`. Without an image, the product shows
// its icon on a "product image to follow" tile.

export type ProductStatus = "In development" | "Planned";

// Shown on a technical tile while a product has no image (names from components/ui/Icon.vue)
export type ProductIcon = "Zap" | "Gauge" | "Activity" | "CreditCard" | "Sun" | "Tablet" | "Router";

export interface ProductImage {
  src: string; // full-size WebP in /public
  small?: string; // ~960px wide WebP for cards
  alt: string;
  concept: boolean; // true: an illustrative render, labelled as such
}

export interface Product {
  slug: string;
  name: string;
  short: string; // one line, for cards
  overview: string;
  features: string[]; // intended features
  applications: string[];
  status: ProductStatus;
  image?: ProductImage;
  icon: ProductIcon;
  featured?: boolean;
}

export const products: Product[] = [
  {
    slug: "smart-transformers",
    name: "Smart Transformers",
    short: "Distribution transformers that report their own health.",
    overview:
      "A distribution transformer with an integrated monitoring unit that measures load, temperature and supply quality and reports them over a secure link, so operators can see problems before they become outages.",
    features: [
      "Integrated monitoring and communication unit",
      "Load, temperature and voltage monitoring",
      "Alerts for overload and abnormal conditions",
      "Data for planning maintenance and network upgrades",
      "Designed to connect with Zenerlink provider dashboards",
    ],
    applications: ["Electricity distribution networks", "Estates and property developments", "Industrial sites", "Mini-grids"],
    status: "In development",
    image: {
      src: "/images/concepts/smart-transformer.webp",
      small: "/images/concepts/smart-transformer-960.webp",
      alt: "Concept render of a Zieon smart distribution transformer with a monitoring unit and green status light",
      concept: true,
    },
    icon: "Zap",
    featured: true,
  },
  {
    slug: "single-phase-smart-meter",
    name: "Single-Phase Smart Meters",
    short: "Connected metering for homes and small businesses.",
    overview:
      "A compact single-phase smart meter for homes, apartments and small shops. It measures consumption accurately and connects to Zenerlink so customers can follow their usage and top up from their phone.",
    features: [
      "Accurate single-phase energy measurement",
      "Clear display with status indicators",
      "Remote reading and two-way communication",
      "Prepaid and postpaid operation",
      "Connects to the Zenerlink app",
    ],
    applications: ["Homes and apartments", "Estates", "Small businesses"],
    status: "In development",
    image: {
      src: "/images/concepts/smart-meter.webp",
      small: "/images/concepts/smart-meter-960.webp",
      alt: "Concept render of a white Zieon smart electricity meter with a dark display and green light bar",
      concept: true,
    },
    icon: "Gauge",
    featured: true,
  },
  {
    slug: "three-phase-smart-meter",
    name: "Three-Phase Smart Meters",
    short: "Metering for larger loads in commercial and industrial sites.",
    overview:
      "A three-phase smart meter for offices, factories and other sites with larger loads, with per-phase measurement and remote access for facility managers and energy providers.",
    features: ["Per-phase energy measurement", "Remote reading and monitoring", "Load profile recording", "Connects to Zenerlink dashboards"],
    applications: ["Commercial buildings", "Industrial facilities", "Large residences"],
    status: "In development",
    icon: "Activity",
  },
  {
    slug: "smart-prepaid-meter",
    name: "Smart Prepaid Meters",
    short: "Pay first, power on: prepaid metering made simple.",
    overview:
      "A prepaid smart meter designed so that a purchase reaches the meter without typing a long token, while still supporting keypad entry where it is needed.",
    features: [
      "Prepaid credit management",
      "Remote top-up from the Zenerlink app",
      "Keypad entry as a fallback",
      "Low-credit notifications",
    ],
    applications: ["Homes and rental properties", "Estates and landlords", "Electricity distribution companies"],
    status: "In development",
    icon: "CreditCard",
  },
  {
    slug: "solar-mini-grid-meter",
    name: "Solar and Mini-Grid Meters",
    short: "Pay-as-you-go metering for solar and mini-grid power.",
    overview:
      "Metering built for solar installations and mini-grids, where operators sell energy on a pay-as-you-go basis and need to manage many customers remotely.",
    features: ["Pay-as-you-go energy sales", "Remote connection and disconnection", "Usage data for each customer", "Operator management through Zenerlink"],
    applications: ["Mini-grid operators", "Solar energy providers", "Rural and off-grid communities"],
    status: "In development",
    icon: "Sun",
  },
  {
    slug: "customer-interface-unit",
    name: "Customer Interface Units",
    short: "A display in the home for a meter mounted outside.",
    overview:
      "A small indoor unit that shows the credit and consumption of a meter installed outside the home, and lets the customer enter tokens without going to the meter.",
    features: ["Credit and consumption display", "Token entry from inside the home", "Low-credit alerts", "Wireless link to the meter"],
    applications: ["Homes with externally mounted meters", "Split-metering installations", "Estates"],
    status: "Planned",
    icon: "Tablet",
  },
  {
    slug: "iot-communication-gateway",
    name: "IoT Communication Gateways",
    short: "The link between meters in the field and the cloud.",
    overview:
      "A gateway that collects data from many meters over a low-power wireless network and passes it securely to the Zenerlink cloud, for estates, buildings and distribution areas.",
    features: ["Collects data from many meters", "Low-power wide-area wireless", "Secure link to the Zenerlink cloud", "Remote management and updates"],
    applications: ["Estates and apartment blocks", "Distribution areas", "Mini-grids"],
    status: "In development",
    icon: "Router",
  },
];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

// Product pages from the previous site, so old links and the Zieon Energies
// redirects still land somewhere sensible.
export const legacyProductSlugs: Record<string, string> = {
  "prepaid-meter": "smart-prepaid-meter",
  "solar-prepaid-meter": "solar-mini-grid-meter",
  "next-gen-lorawan-meter": "iot-communication-gateway",
};
