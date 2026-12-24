# HARROW & VALE — Interactive 3D Digital Playground

An interactive e-commerce storefront and matching admin studio combining real-time **Three.js WebGL** geometry, physics-driven **Framer Motion** drag interactions, layered product inspection, and a clean payment-free reservation checkout.

Built with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, **Three.js**, **Recharts**, and **Lucide React**.

---

## Highlights

- **Real-Time 3D Hero Stage** — Interactive Three.js WebGL sculpture (`TorusKnot` with iridescent lighting, orbital rings, and floating polyhedra) paired with pointer-driven parallax, morphing gradient blobs, magnetic CTAs, and **hold-and-drag floating product cards** bounded to the hero stage.
- **“Drag the Playground” Sandbox** — Dedicated bounded arena where visitors grab, toss, rotate (`-45°` to `+45°`), resize (`0.8×` to `1.25×`), scatter, switch presets (**Orbit**, **Cluster**, **Showcase**), inspect, and add studio objects directly to their bag.
- **Interactive Multi-View Product Showcase** — Drag horizontally to flip between authentic studio and editorial photographs with perspective tilt, zoom (`1.0×`–`1.8×`), and clickable material detail hotspots.
- **Interactive Product Cards & Gallery** — 3D cursor tilt, specular gradient sheen, secondary image reveal, animated wishlist spring button, Quick View modal, and PDP gallery with double-click/button zoom (`1.0× → 1.8× → 2.4×`), drag-to-pan, and fullscreen lightbox.
- **Scroll Storytelling & Code Splitting** — Scroll-linked parallax, clip-path liquid reveals, gradient scroll progress rail, and lazy-loaded chunks for `Sculpture3DCanvas` / `three` and `AdminDashboard` / `recharts`.
- **Payment-Free Direct Reservation Checkout** — Clean contact & delivery address form with live validation, gift card note, courtesy code support (`WELCOME10` for 10% off), inventory deduction, and printable order confirmation folio. **No payment gateway or payment method fields are included.**
- **Admin Dashboard (`/admin`)** — Live KPI cards, Recharts revenue & collection charts, full Product CRUD with studio image picker, searchable/filterable Orders ledger with CSV export and slide-over status updates, Client Directory, Store Settings (shipping threshold & fee), and demo data reset.

---

## Visual System

| Token | Hex | Role |
| --- | --- | --- |
| Electric Blue | `#4263FF` | Primary accent, interactive states, charts |
| Vivid Purple | `#8B5CF6` | Gradients, hover glow, secondary charts |
| Hot Pink | `#FF4FA3` | Badges, wishlist, highlights |
| Neon Lime | `#C5F85C` | Primary hero CTAs, active confirmation pills |
| Soft Lavender | `#E9E2FF` / `#F5F2FF` | Editorial breather surfaces & cards |
| Deep Midnight | `#171629` | Hero, playground arena, footer, admin sidebar |
| Pure White | `#FFFFFF` | Clean gallery canvas & product framing |

**Typography:** `Space Grotesk` (display & headings), `Instrument Serif` (editorial italic accents), and `Inter` (body, navigation, and `tabular-nums` prices/KPIs).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 19 + TypeScript |
| Bundler | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Motion | Framer Motion 15 |
| 3D WebGL | Three.js (direct canvas mount with cleanup & fallback) |
| Routing | React Router v7 |
| Charts | Recharts 3 |
| Icons | Lucide React |
| Linting | Oxlint |
| Persistence | Client-side `localStorage` (`StoreContext`) |

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (tested on Node v24)
- **npm** 9+

### Installation

```bash
git clone https://github.com/Bothub-Harsh/E-commercial-website-.git
cd E-commercial-website-
npm install
```

### Run Locally

```bash
npm run dev
```

> **Windows PowerShell note:** If `npm.ps1` is blocked by execution policy, use `npm.cmd` instead:
> ```powershell
> npm.cmd run dev
> ```

Open:
- Storefront: `http://localhost:5173/`
- Admin Dashboard: `http://localhost:5173/admin`

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build optimized production bundle into `dist/` |
| `npm run preview` | Preview the built production bundle locally |
| `npm run lint` | Run Oxlint across the project |

---

## Application Routes

| Route | Page |
| --- | --- |
| `/` | 14-section interactive 3D digital playground homepage |
| `/shop` | Full catalog with category filters, availability filter, sort, and search sync |
| `/collections/:slug` | Curated collection landing pages |
| `/product/:slug` | Product detail page with zoom/pan gallery, variants, specs, reviews & related items |
| `/cart` | Shopping bag with shipping progress bar and courtesy code (`WELCOME10`) |
| `/checkout` | Validated delivery address & reservation checkout (no payment fields) |
| `/order-confirmation/:orderId` | Printable order confirmation folio |
| `/wishlist` | Saved items with one-click Add All to Bag |
| `/story` | Brand heritage, material philosophy, timeline & showrooms |
| `/admin` | Lazy-loaded Atelier Admin dashboard (overview, catalog CRUD, orders, clients, settings) |

---

## Project Structure

```text
public/
  favicon.svg
  images/                  # 12 local studio & editorial JPG assets
src/
  components/
    playground/            # Interactive 3D & motion component suite
      AnimatedBackground.tsx
      DraggablePlayground.tsx
      FloatingProduct.tsx
      InteractiveHero.tsx
      InteractiveProductGallery.tsx
      MagneticButton.tsx
      ProductShowcase.tsx
      ProductTiltCard.tsx
      ScrollProgressRail.tsx
      ScrollReveal.tsx
      Sculpture3DCanvas.tsx
    AnnouncementBar.tsx
    CartDrawer.tsx
    Footer.tsx
    Header.tsx
    NewsletterSection.tsx
    ProductCard.tsx
    QuickViewModal.tsx
    SearchOverlay.tsx
    SkeletonCard.tsx
    StoreLayout.tsx
    ToastContainer.tsx
  context/
    StoreContext.tsx       # Cart, wishlist, orders, catalog CRUD, reviews, newsletter
  data/
    collections.ts
    orders.ts
    products.ts
  pages/
    AdminDashboard.tsx     # Lazy-loaded admin suite
    CartPage.tsx
    CheckoutPage.tsx
    CollectionPage.tsx
    HomePage.tsx
    OrderConfirmationPage.tsx
    ProductDetailPage.tsx
    ShopPage.tsx
    StoryPage.tsx
    WishlistPage.tsx
  types/
    index.ts
  utils/
    format.ts
  App.tsx
  index.css
  main.tsx
```

---

## Architecture Notes

- **Frontend-only persistence:** There is currently **no separate backend server**. Products, orders, cart, wishlist, reviews, newsletter subscribers, and shipping settings are persisted in browser `localStorage` via `StoreContext.tsx` (with a **Reset Demo Data** action in `/admin` → Store Settings).
- **Performance & Accessibility:** `Sculpture3DCanvas` (`three`) and `AdminDashboard` (`recharts`) are lazy-loaded via `React.lazy` + `Suspense`. Motion honors `prefers-reduced-motion`, native browser cursors are preserved, dragging is bounded without hijacking page scroll, and `Sculpture3DCanvas` disposes all WebGL geometries, materials, and renderers on unmount.
- **No payment processing:** Checkout intentionally collects only contact details, delivery address, and optional notes/gift messages.

---

## Git Branches

| Branch | Purpose |
| --- | --- |
| `main` | Initial phase snapshot (`origin/main`) |
| `backup/luxury-showroom` | Preserved classic luxury editorial showroom iteration |
| `feat/digital-playground` | Bold interactive 3D digital playground implementation |

---

## License

Built for portfolio and project deployment use.
