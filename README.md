# Little Wonders — Premium Gift & Toy Store

A production-ready e-commerce storefront built with Next.js App Router, TypeScript, and Tailwind CSS. Designed to maximize product discovery, WhatsApp inquiries, and online orders for a gifts-and-toys retail brand.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Components, Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion
- **Forms:** React Hook Form + Zod
- **UI Primitives:** Radix UI (shadcn-style components)
- **Icons:** Lucide React
- **Carousels:** Embla Carousel
- **Data fetching:** TanStack React Query
- **Scroll animation:** react-intersection-observer

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/                 Routes (App Router) — pages, layouts, API routes, sitemap/robots
components/
  ui/                Reusable shadcn-style primitives (Button, Card, Dialog, etc.)
  layout/             Header, Footer, mega menu, mobile drawer, floating actions
  shared/             Cross-feature components (ProductCard illustration, breadcrumbs, etc.)
  providers/          App-wide context providers
features/            Feature-scoped components (home sections, product, category, search, contact)
data/                Structured, CMS-ready content (products, categories, brands, FAQs, reviews)
lib/                 Utilities, site config, schema.org helpers, client-side store
types/               Shared TypeScript types
```

## Notable Implementation Notes

- **Illustrations instead of stock photography:** product and hero imagery use a deterministic, theme-based generative SVG illustration system (`components/shared/illustration.tsx`) rather than low-quality placeholder photos.
- **Cart / Wishlist / Compare:** persisted client-side via React Context + localStorage (`lib/store/shop-store.tsx`); orders are placed via a pre-filled WhatsApp message (`/cart`), matching the store's real-world ordering flow.
- **SEO:** per-page metadata, Open Graph image generated at build time (`app/opengraph-image.tsx`), JSON-LD (Organization, LocalBusiness, Product, Breadcrumb, FAQ), `sitemap.ts`, `robots.ts`.
- **Accessibility:** WCAG 2.2 AA-targeted — verified with automated `axe-core` scans across all major routes (0 violations), keyboard-navigable menus/dialogs (Radix), visible focus rings, 44px minimum touch targets.

## Scripts

```bash
npm run dev      # start dev server
npm run build    # production build
npm run start    # run production build
npm run lint     # eslint
```
