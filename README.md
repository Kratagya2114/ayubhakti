# Ayubhakti — Classical Ayurveda storefront

A complete e-commerce website for Ayubhakti: shop, product pages with deep herb
history, self-writing product stories with audio narration, cart, wishlist,
login/registration, checkout and order history.

Built with Next.js 15 (App Router, React 19). Every page has its own URL and
title; product and herb pages are pre-rendered as static HTML with SEO metadata,
Product structured data, a sitemap and robots.txt.

## Run it locally

Start the backend first (see [its README](https://github.com/Infincode08/Ayubhakti-project-/tree/main/ayubhakti-backend)), then:

```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_API_URL = the backend's address
npm run dev                  # http://localhost:5173
npm run build && npm start   # production build (the backend must be running while it builds)
```

## Deploy on Vercel

Every push to `main` deploys automatically.
`.env.production` already holds the live backend and website addresses. If either changes:

- update `.env.production` and push, and
- set `CORS_ORIGIN` on the backend (Render) to the website's address, or browsers will block its requests.

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/shop` | All remedies, with `?cat=`, `?concern=`, `?sort=`, `?q=` filters |
| `/product/[slug]` | Product page (pre-rendered for each product) |
| `/herbs`, `/herbs/[id]` | Herb library and herb profiles (pre-rendered) |
| `/heritage` | History, doshas, eight branches |
| `/cart`, `/checkout`, `/orders/[id]` | Cart, checkout, order confirmation |
| `/login`, `/register`, `/account`, `/wishlist` | Account pages |
| `/admin` | Store admin (orders, products and stock, customers, coupons). Only accounts with the admin role can use it |

Old links like `/#/product/x` from the previous site are redirected to the new URLs.

## Project layout

| File | What it holds |
|---|---|
| `lib/data.js` | Company details, licences and herb histories (products come from the backend) |
| `lib/api.js` | Calls to the backend from the browser |
| `lib/catalog.js` | Products and prices for pre-rendered pages, refreshed every minute |
| `lib/utils.js` | Price formatting, totals, lookups, the history timeline |
| `lib/narrator.js` | Text-to-speech narration shared by every "Listen" button |
| `app/` | One folder per route (`page.jsx`), plus `layout.jsx`, `sitemap.js`, `robots.js` |
| `app/globals.css` | The whole design system (parchment, manuscript, temple-gold theme) |
| `components/StoreProvider.jsx` | Cart, wishlist, coupon, accounts, orders, toasts (React context) |
| `components/chrome.jsx` | Header, cart drawer, search, toasts, opening ceremony |
| `components/shop.jsx` | Product card, buy box, cart line, summaries, herb accordion |
| `components/account.jsx` | Cart, checkout, login/register, account, order and wishlist views |
| `components/narration.jsx` | Listen controls and the self-writing story |
| `components/art.jsx` | Drawn product packs, ornaments |
| `legacy/` | The original plain HTML/CSS/JS version, for reference |

## Changing content

- **Products, prices, coupons, delivery charges**: in the backend, see "Changing products" in [its README](https://github.com/Infincode08/Ayubhakti-project-/tree/main/ayubhakti-backend).
  A new product photo goes in `public/products/` (800×960 transparent WebP), and the product's
  `image` is then `"/products/file.webp"`.
- **New herbs**: add them to `ingredients` in `lib/data.js` *before* a product refers to them.
- **Company details**: fill in licence numbers, phone, email and address in `site` in `lib/data.js`.

Have your vaidya review every historical and therapeutic statement before launch,
and remove the sample reviews unless they are real.

## What is stored where

- **Backend database**: products, stock, accounts, orders, signed-in wishlists, newsletter sign-ups.
- **Visitor's browser**: the cart, the applied coupon, a guest's wishlist (moved into the account on
  sign-in) and the sign-in token.

## Before going live

- **Payments**: connect a gateway such as Razorpay or Cashfree. Until then UPI and card orders are saved
  as "Payment pending" and nothing is charged; cash on delivery works fully.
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
- Licence numbers in the footer
- Shop with category and concern filters, sort and search; wishlist; cart drawer with
  free-shipping progress; coupons (`AYU10`, `PRANA15`); checkout with UPI, card
  and COD options; order confirmation; account page with order history
- Responsive from small phones to desktop; respects reduced-motion settings
