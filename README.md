<div align="center">

# VOLT & CORE

### Interactive 3D Electronics Store & Admin Studio

*Spin a live 3D WebGL core. Hold and drag floating smartphones, laptops & audio gear. Compare specs side-by-side. Shop in INR (₹) with zero payment-gateway friction.*

[![React](https://img.shields.io/badge/React-19-4263FF?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-8B5CF6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-171629?style=for-the-badge&logo=threedotjs&logoColor=C5F85C)](https://threejs.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Physics-FF4FA3?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-4263FF?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-8B5CF6?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![AWS Ready](https://img.shields.io/badge/AWS-Amplify_%7C_S3_%2B_CloudFront-C5F85C?style=for-the-badge&logo=amazonaws&logoColor=171629)](#aws-deployment-map)

**[Quick Start](#quick-start)** · **[Visual Maps](#instant-visual-overview)** · **[Pages](#pages--features-map)** · **[AWS Deploy](#aws-deployment-map)** · **[Folder Map](#project-folder-map)**

</div>

---

## Instant Visual Overview

### At a Glance

| Question | Answer |
| --- | --- |
| **What is it?** | A bold, interactive 3D **electronics e-commerce store** spanning **12 tech categories** |
| **Categories (12)** | Smartphones, Laptops, Tablets, Headphones & Earbuds, Smartwatches, Cameras, Gaming Accessories, Computer Accessories, Speakers, Smart Home, Monitors, Keyboards & Mice |
| **What makes it unique?** | Live **Three.js 3D hero**, **hold-and-drag product cards**, **Drag Playground**, **multi-view hotspot inspector**, and **zoom/pan spec galleries** |
| **Currency & Pricing** | **INR (`₹`)** with MRP strikethrough & automatic **`% OFF`** discount badges |
| **Checkout type** | **Payment-free direct reservation** — delivery address only, zero card/gateway forms |
| **Where is data saved?** | Browser **`localStorage`** (`volt_core_electronics_v1`) via `StoreContext.tsx` (no backend server required to run/deploy) |
| **Promo code** | **`WELCOME10`** (10% off) · Free express shipping over **₹999** (editable in `/admin`) |
| **Admin panel** | Built right in at **`/admin`** — electronics categories, brands, multi-image selector, specs editor, INR charts & CSV export |

---

### Website Sitemap (How Everything Connects)

```mermaid
flowchart TD
    Home["/  Home — 3D Hero & Playground"] --> Shop["/shop  Full Catalog & Filters"]
    Home --> Col["/collections/:slug  Curated Worlds"]
    Home --> PDP["/product/:slug  Zoom, Pan & Reviews"]
    Home --> Story["/story  Brand Story & Timeline"]
    Home --> Wish["/wishlist  Saved Favorites"]

    Shop --> PDP
    Col --> PDP
    Wish --> Cart["/cart  Shopping Bag + WELCOME10"]
    PDP --> Drawer["Slide-Over Cart Drawer"]
    Drawer --> Cart
    Cart --> Checkout["/checkout  Delivery Address Only (No Payment)"]
    Checkout --> Confirm["/order-confirmation/:orderId  Printable Receipt"]

    Home -.-> Admin["/admin  Atelier Admin Dashboard"]
    Admin --> KPI["Overview & Recharts Graphs"]
    Admin --> ProdCRUD["Add / Edit / Delete Products"]
    Admin --> Orders["Order Status & CSV Export"]
    Admin --> Clients["Client Directory & Settings"]
```

---

### Shopping & Order Flow (No Payment Gateway)

```mermaid
sequenceDiagram
    actor User
    participant Store as Storefront UI
    participant State as StoreContext (localStorage)
    participant Admin as /admin Dashboard

    User->>Store: Spin 3D hero / drag cards / inspect product
    User->>Store: Click "Add to Bag" (optional WELCOME10 code)
    Store->>State: Update cart & recalculate shipping ($350 free)
    User->>Store: Submit delivery address on /checkout
    Note over User,Store: Zero payment gateway or card fields
    Store->>State: Create order, decrement stock & clear cart
    State-->>User: Show printable receipt (/order-confirmation/:id)
    State-->>Admin: Order appears live in Orders table & charts
```

---

### Frontend Architecture Map

```mermaid
flowchart LR
    subgraph UI["Presentation Layer"]
        Pages["Pages\nHome · Shop · PDP · Cart · Checkout · Admin"]
        PG["Playground Suite\nThree.js · Drag · Tilt · Zoom · Reveals"]
        Shell["Shared Shell\nHeader · Drawer · Search · QuickView · Footer"]
    end

    subgraph Core["State & Data Layer"]
        Ctx["StoreContext.tsx\nCart · Wishlist · Orders · CRUD · Reviews"]
        Seed["Seed Data\nproducts.ts · collections.ts · orders.ts"]
        LS[("Browser localStorage")]
    end

    subgraph Assets["Static Assets (dist/)"]
        Img["public/images/\n12 local studio & editorial JPGs"]
        Chunks["Lazy-Loaded Chunks\nthree.js · recharts · AdminDashboard"]
    end

    Pages --> PG
    Pages --> Shell
    Pages --> Ctx
    Shell --> Ctx
    Seed --> Ctx
    Ctx <--> LS
    Pages --> Img
    Pages -.-> Chunks
```

---

## Interactive Features Matrix

| Feature | Where To Try It | What Happens |
| --- | --- | --- |
| **Live 3D WebGL Sculpture** | Hero & Editorial section | Drag to spin iridescent Three.js knot, lime/pink rings & floating shapes |
| **Hold & Drag Floating Cards** | Hero & Floating Selections | Grab any product card smoothly (no ghost image) + **Reset** button |
| **Drag Playground Arena** | Home → `#playground` | Move, rotate (`-45°` to `+45°`), scale (`0.8×`–`1.25×`), **Scatter**, presets (`Orbit`/`Cluster`/`Showcase`) |
| **Multi-View Product Rotator** | Home → Multi-View Inspector | Drag horizontally across real photos, zoom `1.0×`–`1.8×`, click pulsing material hotspots |
| **3D Tilt Product Cards** | Shop, Home & Related rows | Cursor-driven tilt, specular glow, alternate image hover, animated heart & `Added!` badge |
| **Zoom & Drag-to-Pan Gallery** | `/product/:slug` | Double-click/button zoom (`1.0× → 1.8× → 2.4×`), drag to inspect textures, fullscreen lightbox |
| **Magnetic Buttons & Scroll Rail** | Storefront-wide | Subtle pointer pull on key CTAs + gradient progress bar across the top edge |
| **Live Search & Mega Menu** | Top Header | Instant catalog search overlay + animated collection dropdown + mobile drawer |
| **Admin Analytics & CRUD** | `/admin` | Live KPIs, Recharts Area & Bar charts, product editor, order status drawer & CSV export |

---

## Brand Color Map

| Color | Swatch | Hex | Used For |
| --- | :---: | --- | --- |
| **Electric Blue** | ![#4263FF](https://img.shields.io/badge/-%234263FF-4263FF?style=flat-square) | `#4263FF` | Primary accents, active pills, revenue chart |
| **Vivid Purple** | ![#8B5CF6](https://img.shields.io/badge/-%238B5CF6-8B5CF6?style=flat-square) | `#8B5CF6` | Gradients, hover borders, collection chart |
| **Hot Pink** | ![#FF4FA3](https://img.shields.io/badge/-%23FF4FA3-FF4FA3?style=flat-square) | `#FF4FA3` | Badges, wishlist hearts, hotspot rings |
| **Neon Lime** | ![#C5F85C](https://img.shields.io/badge/-%23C5F85C-C5F85C?style=flat-square) | `#C5F85C` | Hero CTA, drag indicators, confirmation pills |
| **Soft Lavender** | ![#E9E2FF](https://img.shields.io/badge/-%23E9E2FF-E9E2FF?style=flat-square) | `#E9E2FF` | Editorial cards, soft section dividers |
| **Deep Midnight** | ![#171629](https://img.shields.io/badge/-%23171629-171629?style=flat-square) | `#171629` | 3D hero, playground arena, footer, admin sidebar |
| **Pure White** | ![#FFFFFF](https://img.shields.io/badge/-%23FFFFFF-FFFFFF?style=flat-square&labelColor=171629) | `#FFFFFF` | Clean gallery canvas & crisp product framing |

**Fonts:** `Space Grotesk` (bold display) · `Instrument Serif` (italic accent) · `Inter` (clean body & numbers)

---

## Homepage Section Map (Top to Bottom)

```text
01. Gradient Announcement Bar       → Rotating store highlights
02. Sticky Glass Navigation         → Logo · Shop Mega-Menu · Playground · Search · Wishlist · Bag · Admin
03. 3D Interactive Hero             → Three.js WebGL sculpture + draggable floating products + marquee
04. Floating Selections Zone        → Hold & drag 4 floating product cards inside bounded area
05. Featured Collections Bento      → Asymmetrical liquid-reveal category gallery
06. Drag the Playground Sandbox     → Interactive arena: drag · rotate · scale · scatter · presets
07. Best-Selling Objects            → 4-column 3D tilt product grid
08. Multi-View Product Showcase     → Drag-to-switch angles + zoom + material hotspots
09. Scroll-Driven Craft Editorial   → Parallax workshop photo + mini 3D sculpture
10. New Arrivals                    → Animated pill tabs + shimmer loading skeletons
11. Dual Promo Banners              → Electric gradient (No Payment) + Neon Lime (Free Shipping)
12. Brand Story Timeline            → 1994 · 2008 · 2026 milestones
13. Community Testimonials          → Midnight & lavender review cards
14. Newsletter & Animated Footer    → Drop alerts + oversized brand wordmark footer
```

---

## Quick Start

```bash
git clone https://github.com/Bothub-Harsh/E-commercial-website-.git
cd E-commercial-website-
npm install
npm run dev
```

Open:
- **Storefront:** `http://localhost:5173/`
- **Admin Dashboard:** `http://localhost:5173/admin`

> **Windows PowerShell tip:** If `npm.ps1` is blocked by execution policy, use **`npm.cmd`**:
> ```powershell
> npm.cmd install
> npm.cmd run dev
> ```

| Command | Action |
| --- | --- |
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Type-check (`tsc -b`) and build optimized `dist/` folder |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run lint` | Run Oxlint checks |

---

## AWS Deployment Map

Because **VOLT & CORE** builds to a static `dist/` folder, **no backend server is required**. Choose either AWS path:

```mermaid
flowchart LR
    GH["GitHub Repo\nBothub-Harsh/E-commercial-website-"] --> A["Option 1: AWS Amplify\nAuto build on git push"]
    Local["Local Build\nnpm run build -> dist/"] --> S3["Option 2: Amazon S3\nPrivate static bucket"]
    S3 --> CF["CloudFront CDN\nHTTPS + SPA 403/404 -> /index.html"]
    A --> Live["Live Website\n(/, /shop, /product/:slug, /admin)"]
    CF --> Live
```

<details>
<summary><strong>Option 1: AWS Amplify Hosting (Fastest — Auto-Deploy from GitHub)</strong></summary>

1. Open **AWS Amplify Console** → **Create new app** → **Host web app**.
2. Connect **GitHub** and select **`Bothub-Harsh/E-commercial-website-`**.
3. Pick branch (`main`).
4. Use build spec:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm ci
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: dist
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```
5. Click **Save and deploy**.
6. Under **Hosting → Rewrites and redirects**, add this rule so refreshes on `/shop`, `/product/...`, and `/admin` never 404:
   - **Source:** `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>`
   - **Target:** `/index.html`
   - **Type:** `200 (Rewrite)`

</details>

<details>
<summary><strong>Option 2: Amazon S3 + CloudFront (Production CDN & Custom Domain)</strong></summary>

1. Build locally:
   ```bash
   npm ci
   npm run build
   ```
2. Create an S3 bucket (keep **Block all public access** ON when using CloudFront).
3. Upload `dist/`:
   ```bash
   aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete
   ```
4. Create a **CloudFront** distribution pointing to S3 with **Origin Access Control (OAC)**, **Default root object:** `index.html`, and **Redirect HTTP to HTTPS**.
5. Under **Error pages**, map both **`403`** and **`404`** → `/index.html` with HTTP status **`200`**.
6. On future updates:
   ```bash
   npm run build
   aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete
   aws cloudfront create-invalidation --distribution-id YOUR-DIST-ID --paths "/*"
   ```
7. *(Optional)* Attach a custom domain using **ACM** (SSL) + **Route 53**.

</details>

<details>
<summary><strong>Adding a Backend Later on AWS</strong></summary>

Right now all state is stored in `localStorage`. When you add a backend (e.g., Node.js/Express + database), host it on **AWS App Runner**, **Elastic Beanstalk**, or **EC2**, store uploaded product images in **S3**, and pass the backend URL via `VITE_API_URL` during build.

</details>

---

## Pages & Features Map

| Route | Page | Key Capability |
| --- | --- | --- |
| `/` | Homepage | 14-section 3D playground, drag zones, showcases & storytelling |
| `/shop` | Full Catalog | Search, category pills, stock filter & sorting |
| `/collections/:slug` | Collection Page | Curated category hero & filtered products |
| `/product/:slug` | Product Details | Zoom/pan gallery, finish selector, specs, reviews & related items |
| `/cart` | Shopping Bag | Quantity controls, free-shipping bar & `WELCOME10` code |
| `/checkout` | Checkout | Validated delivery address only (no payment gateway) |
| `/order-confirmation/:orderId` | Confirmation | Printable receipt folio with order reference |
| `/wishlist` | Wishlist | Saved items + one-click Add All to Bag |
| `/story` | Brand Story | Craft materials, 1994–2026 timeline & showrooms |
| `/admin` | Admin Studio | KPIs, Recharts graphs, product CRUD, orders, CSV export & settings |

---

## Project Folder Map

```text
public/
  favicon.svg
  images/                    # 18 local electronics JPG assets (public/images/electronics/)
src/
  components/
    playground/              # 3D & interactive motion components
      AnimatedBackground.tsx # Morphing blobs & pointer glow
      DraggablePlayground.tsx# Drag/rotate/scale/scatter arena
      FloatingProduct.tsx    # Hold-and-drag floating product cards
      InteractiveHero.tsx    # Hero with 3D sculpture & parallax
      InteractiveProductGallery.tsx # Zoom + drag-to-pan PDP gallery
      MagneticButton.tsx     # Pointer-attracted button wrapper
      ProductShowcase.tsx    # Multi-view drag rotator + hotspots
      ProductTiltCard.tsx    # 3D tilt product card + hover swap
      ScrollProgressRail.tsx # Gradient top scroll progress bar
      ScrollReveal.tsx       # Up / scale / liquid clip-path reveals
      Sculpture3DCanvas.tsx  # Real-time Three.js WebGL sculpture
    Header.tsx               # Pill nav, mega-menu & mobile drawer
    CartDrawer.tsx           # Slide-over shopping bag
    QuickViewModal.tsx       # Quick preview dialog
    SearchOverlay.tsx        # Instant catalog search
    NewsletterSection.tsx    # Drop alerts signup
    Footer.tsx               # Animated midnight footer
  context/
    StoreContext.tsx         # Global state + localStorage persistence
  data/                      # Seeded products, collections & orders
  pages/                     # All storefront & admin route pages
  App.tsx                    # Router + lazy loading (three & admin)
  index.css                  # Design tokens, gradients & animations
```

---

## Performance & Bundle Breakdown

Lazy-loading splits heavy libraries out of the initial page load:

| Chunk | Size (Gzipped) | When It Loads |
| --- | --- | --- |
| `index` (main app) | `~128 kB` | Immediately |
| `motion` (Framer Motion) | `~57 kB` | Immediately |
| `three` (WebGL 3D) | `~136 kB` | Lazy (`Suspense` inside Hero & Craft section) |
| `AdminDashboard` + `charts` | `~135 kB` | Lazy (only when visiting `/admin`) |

*(All builds pass `tsc -b && vite build` with 0 errors and 0 warnings; `oxlint` reports 0 errors.)*

---

## Git Branches

| Branch | Status | Purpose |
| --- | --- | --- |
| `main` | `origin/main` | Latest live version (digital playground + docs) |
| `feat/digital-playground` | `origin/feat/digital-playground` | Playground redesign feature branch |
| `backup/luxury-showroom` | Local only | Preserved classic luxury editorial showroom iteration |

---

<div align="center">

Built by **Harsh** · [github.com/Bothub-Harsh/E-commercial-website-](https://github.com/Bothub-Harsh/E-commercial-website-)

</div>
