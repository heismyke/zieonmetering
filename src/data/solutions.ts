// Who the products are for. Each solution has its own page.
// Icons are named here and drawn by components/ui/Icon.vue, so the build
// (which reads this file for SEO) doesn't load the icon library.
export type SolutionIcon = "House" | "Building2" | "Factory" | "Landmark" | "Sun" | "HardHat";

export interface Solution {
  slug: string;
  name: string;
  icon: SolutionIcon;
  short: string;
  intro: string;
  challenges: string[];
  approach: string[];
  products: string[]; // product slugs
  image: string; // concept render shown with the solution
}

export const solutions: Solution[] = [
  {
    slug: "residential",
    image: "/images/concepts/connected-estate",
    name: "Residential and estates",
    icon: "House",
    short: "Fair, visible electricity use for every home.",
    intro:
      "Estates and apartment blocks need every unit to be measured fairly, every resident to see their own usage, and managers to stop chasing payments. Smart prepaid metering connected to Zenerlink is designed to do all three.",
    challenges: ["Disputes over shared or estimated bills", "Residents with no view of their own usage", "Managers collecting payments by hand"],
    approach: ["A smart meter for every home", "Top-ups and usage from the Zenerlink app", "One dashboard for the whole estate"],
    products: ["single-phase-smart-meter", "smart-prepaid-meter", "customer-interface-unit", "iot-communication-gateway"],
  },
  {
    slug: "commercial",
    image: "/images/concepts/meter-and-transformer",
    name: "Commercial buildings",
    icon: "Building2",
    short: "Metering for offices, malls and mixed-use buildings.",
    intro:
      "Commercial buildings share one supply between many tenants. Sub-metering each tenant, with remote reading, makes billing accurate and shows where energy is going.",
    challenges: ["Splitting one supply fairly between tenants", "Manual meter reading", "Little insight into consumption patterns"],
    approach: ["Single- and three-phase meters per tenant", "Remote reading through gateways", "Consumption analytics for facility managers"],
    products: ["three-phase-smart-meter", "single-phase-smart-meter", "iot-communication-gateway"],
  },
  {
    slug: "industrial",
    image: "/images/concepts/smart-transformer",
    name: "Industrial facilities",
    icon: "Factory",
    short: "Visibility over large loads and site transformers.",
    intro:
      "Factories and plants run large loads on their own transformers. Monitoring both the meters and the transformer helps prevent costly downtime and plan capacity.",
    challenges: ["Unplanned downtime from transformer faults", "Large, uneven loads", "Energy costs that are hard to attribute"],
    approach: ["Three-phase smart metering by area or line", "Smart transformer monitoring", "Alerts before limits are reached"],
    products: ["three-phase-smart-meter", "smart-transformers", "iot-communication-gateway"],
  },
  {
    slug: "utilities",
    image: "/images/concepts/meter-and-transformer",
    name: "Electricity distribution companies",
    icon: "Landmark",
    short: "Smarter networks for distribution companies.",
    intro:
      "Distribution companies need accurate metering at the customer and visibility across the network. Connected meters and smart transformers are designed to give both, feeding a single provider dashboard.",
    challenges: ["Revenue lost to unmetered and estimated supply", "Limited visibility of network assets", "Slow response to faults"],
    approach: ["Smart prepaid metering for customers", "Smart transformers on the network", "Provider dashboards in Zenerlink"],
    products: ["smart-prepaid-meter", "smart-transformers", "iot-communication-gateway"],
  },
  {
    slug: "renewable",
    image: "/images/concepts/connected-estate",
    name: "Solar and mini-grid operators",
    icon: "Sun",
    short: "Pay-as-you-go energy, managed remotely.",
    intro:
      "Solar providers and mini-grid operators sell energy to many customers, often far from the nearest office. Pay-as-you-go meters with remote management let them run the network from anywhere.",
    challenges: ["Collecting payments from remote customers", "Managing many connections by hand", "Little data on demand"],
    approach: ["Solar and mini-grid meters", "Remote connection and top-ups", "Operator tools in Zenerlink"],
    products: ["solar-mini-grid-meter", "iot-communication-gateway", "smart-transformers"],
  },
  {
    slug: "property-developers",
    image: "/images/concepts/connected-estate",
    name: "Property developers",
    icon: "HardHat",
    short: "Metering designed into new developments.",
    intro:
      "New developments are the easiest place to get metering right. Planning smart meters, gateways and transformer monitoring from the start avoids retrofits and gives buyers a modern, transparent supply.",
    challenges: ["Retrofitting meters after handover", "Different systems for each block", "Explaining energy costs to buyers"],
    approach: ["Metering planned at design stage", "One connected system for the whole development", "The Zenerlink app for every buyer"],
    products: ["single-phase-smart-meter", "smart-prepaid-meter", "smart-transformers", "iot-communication-gateway"],
  },
];

export const findSolution = (slug: string) => solutions.find((s) => s.slug === slug);
