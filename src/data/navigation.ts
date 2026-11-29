import { products } from "./products";
import { solutions } from "./solutions";

export interface NavLink {
  label: string;
  to: string;
  text?: string; // one line shown under the link in the mega-menu
}

export interface MegaMenu {
  intro: { title: string; text: string; to: string; cta: string };
  links: NavLink[];
  feature: { title: string; text: string; to: string; image: string };
}

export interface NavItem {
  label: string;
  to: string;
  menu?: MegaMenu;
}

export const primaryNav: NavItem[] = [
  { label: "About Us", to: "/about" },
  {
    label: "Products",
    to: "/products",
    menu: {
      intro: {
        title: "Products",
        text: "Smart transformers, smart meters and the devices that connect them to Zenerlink.",
        to: "/products",
        cta: "View all products",
      },
      links: products.map((p) => ({ label: p.name, to: `/products/${p.slug}`, text: p.short })),
      feature: {
        title: "Smart Transformers",
        text: "Distribution transformers that report their own health.",
        to: "/products/smart-transformers",
        image: "/images/concepts/smart-transformer-960.webp",
      },
    },
  },
  {
    label: "Solutions",
    to: "/solutions",
    menu: {
      intro: {
        title: "Solutions",
        text: "Metering for homes, buildings, industry, utilities and renewable energy.",
        to: "/solutions",
        cta: "View all solutions",
      },
      links: solutions.map((s) => ({ label: s.name, to: `/solutions/${s.slug}`, text: s.short })),
      feature: {
        title: "Connected estates",
        text: "Every home metered fairly, every resident informed.",
        to: "/solutions/residential",
        image: "/images/concepts/connected-estate-960.webp",
      },
    },
  },
  { label: "Technology", to: "/technology" },
  { label: "Zenerlink", to: "/zenerlink" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "Contact Us", to: "/contact" },
];

export const footerNav = {
  Products: products.map((p) => ({ label: p.name, to: `/products/${p.slug}` })),
  Solutions: solutions.map((s) => ({ label: s.name, to: `/solutions/${s.slug}` })),
  Company: [
    { label: "Home", to: "/" },
    { label: "About Us", to: "/about" },
    { label: "Technology", to: "/technology" },
    { label: "Zenerlink", to: "/zenerlink" },
    { label: "Partnerships", to: "/partnerships" },
    { label: "Contact Us", to: "/contact" },
  ],
};
