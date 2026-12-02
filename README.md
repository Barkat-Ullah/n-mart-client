<div align="center">
  <a href="https://n-mart-dun.vercel.app/">
    <img src="./public/logo.png" alt="N-Com Logo" width="220" />
  </a>

  <h1>N-Com — Modern E-Commerce &amp; Job Marketplace</h1>

  <p>
    A responsive, accessible Next.js storefront combining a curated product marketplace with an integrated company job board.
  </p>

  <p>
    <a href="https://n-mart-dun.vercel.app/"><strong>Live Demo &rarr; n-mart-dun.vercel.app</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16.3-000000?style=flat-square&logo=next.js&logoColor=white" alt="Next.js 16.3" />
    <img src="https://img.shields.io/badge/React-19.2-149ECA?style=flat-square&logo=react&logoColor=white" alt="React 19.2" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Deployed on Vercel" />
  </p>
</div>

---

## Live Preview

- **Production URL:** [https://n-mart-dun.vercel.app/](https://n-mart-dun.vercel.app/)

---

## Key Features & Storefront Sections

| Section | Highlights |
| :--- | :--- |
| **Responsive Navbar** | Sticky header with N-Com branding, combined category-selector + search pill, wishlist, cart, and Sign In controls. Switches on mobile (`< 768px`) to a compact top bar with a menu popover above full-width Category and Search bars. Includes a 12-category native Popover dropdown powered by CSS Anchor Positioning. |
| **Hero & Featured Deal Strip** | Full-bleed Black Friday hero banner above 4 featured `ProductCard` items featuring a smooth 300ms hover / `:focus-within` / touch-tap transformation (gradient shift, centered title, and price-to-**Buy Now** transition with zero layout shift). Adapts into a looping horizontal CSS Scroll Snap carousel with pagination markers on mobile. |
| **Category Grid** | 12 product categories (**Routers**, **Electronics**, **Mobile**, **Accessories**, **Computer**, **Lifestyle**, **Medicine**, **Plastic**, **Kitchen**, **Watch**, **Shoe**, **Gadgets**) rendered with `@container`-aware cards across orphan-free grids (`2` / `3` / `4` / `6` columns). |
| **Featured Products** | 4-column responsive product grid with ratings, interactive wishlist toggles, add-to-cart confirmation states, and outlined-to-solid purple **Buy Now** CTAs. |
| **Flash Deals** | 3-column highlighted deal showcase paired with a live, hydration-safe countdown timer (`Days`, `Hour`, `Minutes`, coral-accented `Seconds`). |
| **Featured Jobs (Job Marketplace)** | Distinct job-ticket cards posted by verified marketplace brands with location/work-mode metadata, skill chips, salary range, bookmark toggle, **See All Jobs** action, and an interactive native `<dialog>` **Quick Apply** modal with inline validation. |
| **Best Seller** | Single-row horizontally scrollable filter tabs (**Top 20**, **Gadget**, **Medical**, **Fashion**) with keyboard navigation (`focusgroup` + roving-tabindex fallback), `hidden="until-found"` find-in-page panel support, and a 2-column horizontal product card layout. |
| **Top Brand & Curated Lists** | 8 featured brand logo cards (**Husqvarna**, **ZARA**, **CARA**, **Lufthansa**, **NECX**, **Barbie**, **Amazon**, **Puma**) integrated directly with a 3-column showcase (**Onsale Products**, **Top Rated Products**, **Best Sell Products**). |
| **Newsletter Subscribe** | Full-width rounded promotional banner with an accessible email subscription form, blur/submit validation, iOS-zoom-safe `16px` input sizing, and live status feedback. |
| **Footer** | Centered brand summary, active-route navigation links, and accessible social media links (Facebook, Instagram, X). |

---

## Tech Stack

- **Framework:** [Next.js 16.3.2](https://nextjs.org/) (App Router & Turbopack)
- **UI Library:** [React 19.2.8](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/) (strict mode, zero `any`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/postcss`) + `clsx` & `tailwind-merge`
- **Icons:** [Lucide React](https://lucide.dev/) & embedded brand SVGs
- **Typography:** [Geist & Geist Mono](https://vercel.com/font) via `next/font/google`
- **Linting:** ESLint 9 (`eslint-config-next`)

---

## Project Structure

```text
n-mart-frontend/
├── public/
│   ├── brand/                       # 8 brand logos for Top Brand & Featured Jobs
│   ├── category/                    # 12 transparent category PNG assets
│   ├── hero-bg.png                  # Hero banner backdrop
│   ├── hero-cup image.png           # Hero product visual
│   ├── hero-vr-headset.jpg          # Demo product studio asset
│   ├── logo.png                     # N-Com primary brand mark
│   └── newsletter-bg-image.png      # Newsletter banner backdrop & portrait
└── src/
    ├── lib/
    │   ├── demo-jobs.ts             # Typed Featured Jobs demo listings
    │   ├── demo-products.ts         # Typed Featured, Flash, Best Seller & Showcase data
    │   └── utils.ts                 # cn() Tailwind class merge helper
    └── app/
        ├── globals.css              # Tailwind v4 + Popover, Anchor, Carousel, Tabs & Dialog CSS
        ├── layout.tsx               # Root layout & Geist font configuration
        ├── (layout)/
        │   ├── layout.tsx           # Shared Navbar + main + Footer shell
        │   └── page.tsx             # Home route entry
        └── components/
            ├── HomeSection.tsx      # Full homepage composition
            ├── pages/
            │   ├── Hero.tsx
            │   ├── Category.tsx
            │   ├── FeaturedProducts.tsx
            │   ├── FlashDeals.tsx
            │   ├── FeaturedJobs.tsx
            │   ├── BestSeller.tsx
            │   ├── TopBrand.tsx
            │   └── Newsletter.tsx
            └── shared/
                ├── Navbar.tsx
                ├── Footer.tsx
                ├── SectionHeader.tsx
                ├── ProductCard.tsx
                ├── StoreProductCard.tsx
                ├── CompactProductCard.tsx
                ├── CategoryCard.tsx
                ├── BrandCard.tsx
                ├── JobCard.tsx
                └── CountdownTimer.tsx
```

---

## Reusable Shared Components

| Component | Purpose |
| :--- | :--- |
| `SectionHeader` | Consistent section heading + pill action link/button + optional inline slot (e.g., countdown timer). |
| `ProductCard` | Zero-layout-shift hover/focus/touch reveal card used in the Hero deal strip. |
| `StoreProductCard` | Multi-variant (`featured`, `flash`, `horizontal`) product card with wishlist & add-to-cart states. |
| `CompactProductCard` | Compact single-link horizontal product row used in the 3-column Top Brand showcase. |
| `CategoryCard` | Container-query-driven category tile (`<Link>` or `<button>` depending on props). |
| `BrandCard` | Double-layered white + soft-gray inset brand logo tile. |
| `JobCard` | Editorial job-ticket card with company badge, skill chips, dashed salary footer, bookmark toggle, and Apply action. |
| `CountdownTimer` | Live ticking `tabular-nums` countdown with coral-highlighted seconds pill. |

---

## Modern Web & Accessibility Standards

- **Native Top-Layer UI:** Uses HTML `popover="auto"` with CSS Anchor Positioning (`position-area`, `position-try-fallbacks`) for dropdowns/menus and native `<dialog>` with `showModal()` + `overscroll-behavior: contain` for the Quick Apply modal, with graceful JS fallbacks for unsupported browsers.
- **Responsive Without Hacks:** Uses CSS Container Queries (`@container`), logical properties, dynamic viewport units (`dvw`/`dvh`), and CSS Scroll Snap with `order`-based continuous looping on mobile.
- **Keyboard & Screen-Reader Ready:** Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `role="search"`), disambiguated accessible button names, `:focus-visible` indicators, `aria-pressed` / `aria-selected` / `aria-current` state management, and full `prefers-reduced-motion` support.
- **LCP & Asset Optimization:** Next.js `<Image>` with scoped `fetchPriority="high"` strictly on the primary hero LCP media and `loading="lazy"` on below-the-fold product, category, and brand assets.

---

## Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm** (or `pnpm` / `yarn` / `bun`)

### Local Development

```bash
# 1. Clone the repository
git clone <your-repository-url>
cd n-mart-frontend

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack. |
| `npm run build` | Builds the production application bundle. |
| `npm run start` | Serves the production build locally. |
| `npm run lint` | Runs ESLint across the codebase. |
| `npx tsc --noEmit` | Runs TypeScript static type checking. |

---

## Deployment

This project is deployed on **[Vercel](https://vercel.com/)** and live at **[https://n-mart-dun.vercel.app/](https://n-mart-dun.vercel.app/)**.

To deploy your own instance:
1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in the [Vercel Dashboard](https://vercel.com/new).
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.
