// Technologies Zieon Metering is exploring or developing. Icons are names,
// drawn by components/ui/Icon.vue.
export interface Capability {
  icon: "Radio" | "Network" | "CreditCard" | "Gauge" | "ChartLine" | "ShieldCheck" | "Cloud" | "Wallet";
  title: string;
  text: string;
}

export const capabilities: Capability[] = [
  { icon: "Radio", title: "Internet of Things", text: "Meters and transformers as connected devices that report on their own." },
  { icon: "Network", title: "Advanced Metering Infrastructure", text: "Two-way communication between meters, gateways and the cloud." },
  { icon: "CreditCard", title: "Smart prepaid metering", text: "Credit that reaches the meter without typing a 20-digit token." },
  { icon: "Gauge", title: "Remote meter reading", text: "Readings collected automatically, with no visit to the meter." },
  { icon: "ChartLine", title: "Consumption analytics", text: "Daily, weekly and monthly usage that customers and operators can act on." },
  { icon: "ShieldCheck", title: "Secure device communication", text: "Encrypted links and authenticated devices from meter to cloud." },
  { icon: "Cloud", title: "Cloud energy management", text: "One platform to manage meters, customers and networks at scale." },
  { icon: "Wallet", title: "Connected payments", text: "Purchases from the app, bank transfer or card, credited to the meter." },
];

// The ecosystem diagram: the intended architecture, not a list of live integrations.
export interface EcoNode {
  id: string;
  label: string;
  text: string;
}

export const ecosystem: EcoNode[] = [
  { id: "meters", label: "Zieon smart meters", text: "Measure consumption and receive credit at homes, businesses and sites." },
  { id: "network", label: "Communication network", text: "Gateways and wireless links carry data between devices and the cloud." },
  { id: "cloud", label: "Zenerlink cloud", text: "Stores readings, processes payments and manages every connected device." },
  { id: "app", label: "Zenerlink app", text: "Customers buy units, see their balance and follow their usage." },
  { id: "dashboard", label: "Management dashboard", text: "Operators see meters, customers and network health in one place." },
  { id: "providers", label: "Providers and managers", text: "Distribution companies, mini-grids and property managers run their networks." },
];
