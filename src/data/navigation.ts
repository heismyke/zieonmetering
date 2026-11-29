import { products } from "./products";
import { solutions } from "./solutions";

export interface NavLink {
  label: string;
  to: string;
}

export interface NavItem {
  label: string;
  to: string;
  // Products and Solutions open a dropdown panel on desktop
  menu?: { title: string; links: NavLink[]; all: NavLink };
}

export const primaryNav: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  {
    label: "Products",
    to: "/products",
    menu: {
      title: "Products",
      links: products.map((p) => ({ label: p.name, to: `/products/${p.slug}` })),
      all: { label: "All products", to: "/products" },
    },
  },
  {
    label: "Solutions",
    to: "/solutions",
    menu: {
      title: "Solutions",
      links: solutions.map((s) => ({ label: s.name, to: `/solutions/${s.slug}` })),
      all: { label: "All solutions", to: "/solutions" },
    },
  },
  { label: "Technology", to: "/technology" },
  { label: "Zenerlink", to: "/zenerlink" },
  { label: "Partnerships", to: "/partnerships" },
  { label: "Contact", to: "/contact" },
];

export const footerNav = {
  Products: products.map((p) => ({ label: p.name, to: `/products/${p.slug}` })),
  Solutions: solutions.map((s) => ({ label: s.name, to: `/solutions/${s.slug}` })),
  Company: [
    { label: "About us", to: "/about" },
    { label: "Technology", to: "/technology" },
    { label: "Zenerlink", to: "/zenerlink" },
    { label: "Partnerships", to: "/partnerships" },
    { label: "Contact us", to: "/contact" },
  ],
};
