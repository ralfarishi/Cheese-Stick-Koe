# Cheese Stick Koe — Official Website

Official product catalog and WhatsApp ordering website for **Cheese Stick Koe**, a home-based bakery in Bekasi, Indonesia specializing in genuine Edam cheese sticks, baked cakes, brownies, savory pasta bakes, and fresh fruit Yakult drinks (officially Halal-certified).

## Tech Stack

- **Framework:** Next.js 16.5 LTS (App Router, React Server Components, `next/font`, Turbopack)
- **UI & Language:** React 19.3, TypeScript 5.9
- **Styling:** Tailwind CSS v4 with custom WCAG 2.1 AA-verified light and dark color tokens
- **Motion & Interaction:** GPU-composited CSS transitions (`tw-animate-css` with full `prefers-reduced-motion` support) and lazy-loaded Yet Another React Lightbox

## Prerequisites

- **Node.js:** `>=22.12.0` (**Node.js 26 Active LTS** recommended, matching `.nvmrc`)
- **npm:** `10+`

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the local development server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in your browser.

## Quality Checks

Run the full verification suite before committing or deploying changes:

```bash
npm run typecheck
npm run lint
npm run build
```

## Project Structure

- `src/app/` — Next.js App Router root layout, SEO metadata, JSON-LD `Bakery` schema, and home page.
- `src/components/layout/` — Persistent chrome (`Header`, `Footer`).
- `src/components/providers/` — Client context providers (`ThemeProvider`, `SmoothScroll`).
- `src/components/sections/` — Landing page sections and colocated item cards (`Hero`, `About`, `Menu`, `Galleries`, `Testimonials`).
- `src/components/overlays/` — Lazy client overlays (`ClientOverlays`, `HalalModal`, `WhatsappFloating`).
- `src/components/cart/` — Modular shopping cart context, header trigger, and checkout drawer.
- `src/components/ui/` — Reusable UI primitives (`Button`, `Card`, `BrandIcons`, `ImageLightbox`).
- `src/config/site.ts` — Single source of truth for brand details, WhatsApp contacts, business hours, and IDR currency formatting.
- `src/data/` — Typed static datasets for menu products, gallery items, about highlights, and customer testimonials.
- `src/hooks/` — Reusable hooks for reference-counted scroll locking (`useScrollLock`), hydration sync (`useHydrated`), and accessible modal focus/keyboard handling (`useDialogA11y`).
- `src/styles/globals.css` — Tailwind CSS v4 `@theme` design tokens and base typography rules.
