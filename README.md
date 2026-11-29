# Zieon Metering — website

Corporate website for Zieon Metering Technologies Ltd, a Zieon Energies
company (www.zieonmetering.com). Vue 3, TypeScript, Vite, Tailwind CSS,
Vue Router and Lucide icons.

- `npm run dev`: local server on http://127.0.0.1:5175
- `npm run build`: type-check, build, and pre-render every page's `<head>`,
  plus `sitemap.xml`, `robots.txt` and `404.html` (see `build/seo-plugin.ts`)
- Add `?static` to any URL to show the page without scroll animations
  (useful for screenshots).

## Where things live

| What | Where |
|---|---|
| Products, solutions, technology, navigation, company facts | `src/data/` |
| Page titles, descriptions, structured data | `src/seo/meta.ts` |
| Pages | `src/views/` |
| Shared components | `src/components/site/` (header, footer, layout) and `src/components/ui/` |
| Enquiry sending | `src/services/enquiry.ts` |
| Images | `public/images/` (see below) |

## Images

```
public/images/
  concepts/    AI-generated concept renders (meter, transformer, scenes), WebP at full size and 960px
  zenerlink/   Zenerlink app screens with sample data
public/brand/  logo mark and app icons
public/og/     1200x630 share image
```

Every concept render is labelled on the page as an illustrative render.
To use a real product photograph:

1. Put it in `public/images/products/`, ideally as WebP at about 1448px wide
   plus a 960px copy.
2. In `src/data/products.ts`, set the product's `image` to the new file with
   `concept: false`. The "Concept render" label disappears automatically.

Products without an `image` use a drawn illustration (`src/components/ui/ProductArt.vue`).

## Enquiry forms

The partnership and contact forms never pretend to send. They POST to the
endpoint in `VITE_ENQUIRY_ENDPOINT`:

```
POST <VITE_ENQUIRY_ENDPOINT>
Content-Type: application/json

{ "kind": "partnership" | "contact" | "product",
  "fields": { "name": "...", "company": "...", "email": "...", "phone": "...",
              "country": "...", "category": "...", "product": "...", "message": "..." },
  "page": "/partnerships", "sentAt": "2026-11-29T12:00:00.000Z" }
```

Any 2xx response counts as delivered; anything else shows an error. With no
endpoint set, the form says the message was not sent and offers to copy it
(and to email it, if `VITE_CONTACT_EMAIL` is set). Spam protection: a hidden
honeypot field and a minimum of 2.5 seconds on the page before sending.

## Contact details

Only verified details are shown. Set them as build variables:
`VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS`. Leave a
variable empty and the site hides that detail. Social links go in
`COMPANY.socials` in `src/data/company.ts`.
