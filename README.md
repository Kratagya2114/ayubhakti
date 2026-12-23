# Ayubhakti — Classical Ayurveda storefront

A complete e-commerce website for Ayubhakti: shop, product pages with deep herb
history, self-writing product stories with audio narration, cart, wishlist,
login/registration, checkout, order history and public batch verification.

Built with Next.js 15 (App Router, React 19). Every page has its own URL and
title; product and herb pages are pre-rendered as static HTML with SEO metadata,
Product structured data, a sitemap and robots.txt.

## Run it locally

```bash
npm install
npm run dev                  # http://localhost:5173
npm run build && npm start   # production build
```

Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://ayubhakti.in`) when deploying so the
sitemap and canonical links use your real domain.

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/shop` | All remedies, with `?cat=`, `?concern=`, `?sort=`, `?q=` filters |
| `/product/[slug]` | Product page (pre-rendered for each product) |
| `/herbs`, `/herbs/[id]` | Herb library and herb profiles (pre-rendered) |
| `/heritage` | History, doshas, eight branches, vaidya council |
| `/verify` | Batch certificate lookup, `?code=AYB-…` |
| `/cart`, `/checkout`, `/orders/[id]` | Cart, checkout, order confirmation |
| `/login`, `/register`, `/account`, `/wishlist` | Account pages |

Old links like `/#/product/x` from the previous site are redirected to the new URLs.

## Project layout

| File | What it holds |
|---|---|
| `lib/data.js` | **All content**: products, herb histories, batch certificates, vaidyas, licences |
| `lib/utils.js` | Price formatting, totals, lookups, the history timeline |
| `lib/narrator.js` | Text-to-speech narration shared by every "Listen" button |
| `app/` | One folder per route (`page.jsx`), plus `layout.jsx`, `sitemap.js`, `robots.js` |
| `app/globals.css` | The whole design system (parchment, manuscript, temple-gold theme) |
| `components/StoreProvider.jsx` | Cart, wishlist, coupon, accounts, orders, toasts (React context) |
| `components/chrome.jsx` | Header, cart drawer, search, toasts, opening ceremony |
| `components/shop.jsx` | Product card, buy box, cart line, summaries, batch verifier, herb accordion |
| `components/account.jsx` | Cart, checkout, login/register, account, order and wishlist views |
| `components/narration.jsx` | Listen controls and the self-writing story |
| `components/art.jsx` | Drawn product packs, mandala, ornaments |
| `legacy/` | The original plain HTML/CSS/JS version, for reference |

## Replacing the demo products with your real ones

Edit only `lib/data.js`.

1. **Products**: each entry in `products` looks like this:
   ```js
   {
     id: "p1", slug: "ashwagandha-bala-rasayana",   // slug = the URL
     name: "…", sanskritName: "…",
     category: "Rasayana",                          // must be in `categories`
     form: "bottle",                                // bottle | jar | dropper (pack drawing)
     concerns: ["Stress", "Vitality"],              // must be in `concerns`
     price: 649, mrp: 799, size: "60 capsules",
     rating: 4.8, reviews: 412, stock: 34,
     color: "#7a2a1d",                              // pack colour
     featured: true,                                // show on home page
     batch: "AYB-ASH-2611",                         // current batch code on the pack
     ingredients: [["ashwagandha", "400 mg"], …],   // keys from `ingredients`
     short: "One-line summary",
     story: `The text that types itself and is read aloud`,
     howToUse: "…",
     classical: { ref: "Charaka Samhita · …", note: "…" },
   }
   ```
2. **New herbs**: add them to `ingredients` with their history paragraphs and timeline.
3. **Batch certificates**: replace the demo `buildDemoBatches` block with your real
   lab results, one entry per batch code.
4. **Company details**: fill in licence numbers, phone, email and address in `site`,
   then set `demoMode: false` to remove the demo ribbon.
5. **Real product photos**: set `image: "file.webp"` (a file in `public/products/`, 800×960 transparent WebP)
   and `ProductArt` shows it; products without `image` still get the drawn pack.
6. **Brochure-style products** (see `brochure()` in `lib/data.js`): `composition: { per, items: [[name, qty], …] }`,
   `type`, `hindi`, `claims`. `rating`, `reviews`, `batch`, `story`, `classical` and `sanskritName` are optional;
   the page hides the matching sections (reviews, lab certificate, story, classical reference) when they are missing.
7. **Sizes and flavours**: add one product per size, cheapest first, all with the same `group: "Ashoka Cordial"`.
   Listings show the group once and the product page shows a picker. `option` overrides the picker label
   (default: `size`) and `optionType: "Flavour"` its title (default: "Size").

Have your vaidya review every historical and therapeutic statement before launch,
and remove the sample reviews and vaidya profiles unless they are real.

## Before going live: what still needs a backend

This version stores accounts, carts and orders **in each visitor's browser**, so it
works as a fully clickable demo with no server. A real store also needs:

- **Payments**: a gateway such as Razorpay, Cashfree or Stripe. The checkout's
  "Place order" step is where it plugs in.
- **Real accounts and orders**: a backend or platform (e.g. Supabase or Firebase,
  or Shopify/WooCommerce as the commerce engine behind this design) so orders reach you
  and customers can log in from any device.
- **Order emails/SMS, shipping integration (e.g. Shiprocket), GST invoices**.
- **Legal pages**: privacy policy, terms, refund and shipping policy.

## Features

- Opening "diya" ceremony with the shloka *Sarve santu nirāmayāḥ* (once per visit)
- Product story that writes itself like ink on a palm-leaf manuscript the moment
  a product opens, plus **Listen** narration (pause, resume, speed control,
  sentence-by-sentence highlighting) using the browser's built-in speech
- Every herb has an expandable history with its Sanskrit name, Ayurvedic properties
  (rasa, virya, vipaka, dosha), a timeline through the classical texts, and its own
  audio narration
- **Trust features**: public batch verification with full lab certificate, the
  classical text reference for every formula, seed-to-shelf journey, herb origins,
  vaidya council, licence numbers in the footer
- Shop with category and concern filters, sort and search; wishlist; cart drawer with
  free-shipping progress; coupons (`AYU10`, `PRANA15`); checkout with UPI, card
  and COD options; order confirmation; account page with order history
- Responsive from small phones to desktop; respects reduced-motion settings
