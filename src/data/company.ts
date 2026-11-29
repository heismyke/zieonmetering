// Company facts shown on the site. Contact details and social links appear
// only once they are confirmed: leave a field empty and the site hides it.
// (On 29 Nov 2026 zieonmetering.com had no DNS and zieonenergies.com no mail
// servers, so no address could be shown as working.)

export const COMPANY = {
  name: "Zieon Metering",
  legalName: "Zieon Metering Technologies Ltd",
  parent: "Zieon Energies",
  parentUrl: "https://www.zieonenergies.com",
  tagline: "Intelligent Metering. Smarter Energy.",
  description:
    "Zieon Metering develops intelligent electricity metering and connected energy technology for homes, businesses and energy providers across Africa.",
  // Verified contact details only
  email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ?? "",
  phone: (import.meta.env.VITE_CONTACT_PHONE as string | undefined) ?? "",
  address: (import.meta.env.VITE_CONTACT_ADDRESS as string | undefined) ?? "",
  socials: [] as { label: string; url: string }[],
};

export const ZENERLINK_URL = "https://www.zenerlink.com";
