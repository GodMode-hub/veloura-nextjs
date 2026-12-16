# VELOURA Atelier — Next.js 15 Luxury eCommerce Storefront

A production-structured luxury fashion storefront built with **Next.js 15 App Router**, **React 19**, **TypeScript**, and **Tailwind CSS**.

**Live Demo:** https://veloura-nextjs.vercel.app

## Highlights

- **Multi-Page App Router Architecture:** Dedicated routes for Shop (`/`), Runway Lookbook (`/lookbook`), Atelier Provenance & Reviews (`/atelier`), Client Care FAQ (`/faq`), statically generated Product Detail Pages (`/products/[slug]`), and Checkout (`/checkout`).
- **Technical SEO Built-In:** Dynamic `generateMetadata`, canonical URLs, OpenGraph tags, Product JSON-LD structured data, `sitemap.ts`, and `robots.ts`.
- **Interactive Shopping State:** Global `CartProvider` context with `localStorage` persistence for both the Atelier Bag and Saved Wishlist, 1-click Lookbook outfit bundles, promo code validation (`VELOURA10`), and in-catalog Quick View modal.
- **Responsive Mobile-First UI:** Dedicated horizontal page strip on small screens, zero horizontal overflow down to 375px viewports.

## Architecture & Trade-offs

- **Static product data (`lib/products.ts`):** Products, lookbook sets, and reviews are statically typed in TypeScript and pre-rendered via `generateStaticParams` for instant TTFB. In a multi-tenant production store, `lib/products.ts` would be swapped for a headless commerce client (e.g., Medusa or Shopify Storefront API) with ISR (`revalidate`).
- **Client-side cart hydration:** Cart and wishlist state hydrate inside `useEffect` rather than during initial render to avoid React hydration mismatches between server HTML and `localStorage`.

## Project Structure

```text
app/
  page.tsx                 # Main storefront entry
  lookbook/page.tsx        # Editorial campaign & 1-click Lookbook bundles
  atelier/page.tsx         # Material provenance & verified client reviews
  faq/page.tsx             # Interactive sizing/shipping FAQ & VIP drop signup
  products/[slug]/page.tsx # SSG product detail pages + JSON-LD schema
  checkout/page.tsx        # Express checkout flow
  sitemap.ts & robots.ts   # Search engine crawl directives
components/
  CartProvider.tsx         # Global cart, wishlist, drawers & toast state
  StorefrontClient.tsx     # Faceted filters, search, sort & Quick-View modal
lib/
  products.ts              # Typed catalog, lookbook sets, reviews & FAQs
```

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.
