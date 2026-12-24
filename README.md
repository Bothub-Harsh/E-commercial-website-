<div align="center">

# VOLT & CORE

### Interactive 3D Electronics Store & Admin Studio — Developer & Deployment Guide

*Real-time **Three.js WebGL** · **Framer Motion** physics · **12 electronics categories** · **INR (₹)** pricing · Payment-free reservation checkout · Static AWS-ready SPA*

[![React](https://img.shields.io/badge/React-19-4263FF?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-8B5CF6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-171629?style=for-the-badge&logo=vite&logoColor=C5F85C)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-171629?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-4263FF?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![AWS Ready](https://img.shields.io/badge/Deploy-Amplify_%7C_S3_%2B_CF_%7C_Docker-C5F85C?style=for-the-badge&logo=amazonaws&logoColor=171629)](#deployment-playbook-aws--static-hosts)

**[Local Dev](#1-developer-quick-start)** · **[Architecture](#2-architecture--data-flow)** · **[Routes & API](#3-routes-state--data-contracts)** · **[Extending](#4-developer-recipes)** · **[AWS Deploy](#5-deployment-playbook-aws--static-hosts)** · **[Troubleshooting](#7-troubleshooting)**

</div>

---

## Executive Snapshot

| Property | Value |
| --- | --- |
| **Application Name** | **VOLT & CORE** |
| **Type** | Client-side React SPA (`dist/` static output — no runtime server required) |
| **Domain** | Electronics e-commerce across **12 categories**, **14 seeded products**, **18 local images** |
| **Currency & Rules** | **INR (`₹`)** via `en-IN` formatter · Free shipping **≥ ₹999** (`₹149` below) · Coupon **`WELCOME10`** (10% off) |
| **Payment Processing** | **None (by design)** — direct reservation checkout collects delivery details only |
| **State & Persistence** | React Context (`StoreContext.tsx`) persisted to `localStorage` key `volt_core_electronics_v1` |
| **Admin Portal** | `/admin` (lazy-loaded) — KPIs, Recharts graphs, Product CRUD, multi-image picker, spec builder, Order ledger, CSV export |
| **Bundle Performance** | `index` ~134 kB gz · `motion` ~57 kB gz · `three` ~136 kB gz *(lazy)* · `charts` + `Admin` ~136 kB gz *(lazy)* |

---

## 1. Developer Quick Start

### Prerequisites

| Tool | Recommended Version | Notes |
| --- | --- | --- |
| **Node.js** | `20 LTS` or `24` | Verified on Node `v24.21.0` |
| **npm** | `10+` | Windows PowerShell: use `npm.cmd` if `npm.ps1` is blocked |
| **Git** | `2.40+` | Branch: `main` |

### Clone & Run

```bash
git clone https://github.com/Bothub-Harsh/E-commercial-website-.git
cd E-commercial-website-
npm ci
npm run dev
```

<details>
<summary><strong>Windows PowerShell commands (if script execution policy blocks <code>npm.ps1</code>)</strong></summary>

```powershell
npm.cmd ci
npm.cmd run dev
```

Production build + local static preview:
```powershell
npm.cmd run build; npm.cmd run preview
```

</details>

| Endpoint | URL |
| --- | --- |
| Storefront | `http://localhost:5173/` |
| Admin Dashboard | `http://localhost:5173/admin` |
| Production Preview (`npm run preview`) | `http://localhost:4173/` |

### NPM Scripts

| Script | Runs | Output / Purpose |
| --- | --- | --- |
| `npm run dev` | `vite` | Local HMR dev server |
| `npm run build` | `tsc -b && vite build` | Strict TS project-ref check + minified `dist/` bundle |
| `npm run preview` | `vite preview` | Serves `dist/` locally for pre-deploy sanity check |
| `npm run lint` | `oxlint` | Fast static lint across `src/` |

---

## 2. Architecture & Data Flow

### System Diagram

```mermaid
flowchart LR
    subgraph Build["Build Pipeline (Vite 8 + TS)"]
        Src["src/ + public/images/electronics/"] --> TS["tsc -b"]
        TS --> Bundle["dist/\nindex · motion · three (lazy) · charts (lazy)"]
    end

    subgraph Runtime["Browser Runtime"]
        Router["React Router v7\n10 Client Routes"]
        UI["Pages & Playground Suite\nThree.js · Framer Motion · Recharts"]
        Ctx["StoreContext.tsx\nCart · Wishlist · Orders · CRUD · Reviews"]
        LS[("localStorage\nvolt_core_electronics_v1")]
    end

    Bundle --> Router
    Router --> UI
    UI <--> Ctx
    Ctx <--> LS
```

### Order Lifecycle Sequence (Payment-Free Reservation)

```mermaid
sequenceDiagram
    actor Buyer
    participant UI as Storefront (/product, /cart, /checkout)
    participant Ctx as StoreContext
    participant LS as localStorage
    participant Admin as /admin (Lazy Chunk)

    Buyer->>UI: Add gadget + optional WELCOME10 coupon
    UI->>Ctx: addToCart(productId, qty, finish)
    Ctx->>LS: Persist cart
    Buyer->>UI: Submit contact & India delivery address
    Note over Buyer,UI: No payment gateway / card fields
    UI->>Ctx: placeOrder(address)
    Ctx->>Ctx: Generate VC-2026-XXXX · decrement stock
    Ctx->>LS: Persist order + updated stock + empty cart
    Ctx-->>UI: Navigate /order-confirmation/:orderNumber
    Ctx-->>Admin: Live order row, KPI & chart update
```

### Directory Map

```text
.
├── public/
│   ├── favicon.svg                 # Brand icon (V)
│   └── images/electronics/         # 18 local JPG product & editorial assets (zero hotlinks)
├── src/
│   ├── components/
│   │   ├── playground/             # Reusable interactive & 3D component suite
│   │   │   ├── AnimatedBackground.tsx
│   │   │   ├── DraggablePlayground.tsx
│   │   │   ├── FloatingProduct.tsx
│   │   │   ├── InteractiveHero.tsx
│   │   │   ├── InteractiveProductGallery.tsx
│   │   │   ├── MagneticButton.tsx
│   │   │   ├── ProductShowcase.tsx
│   │   │   ├── ProductTiltCard.tsx
│   │   │   ├── ScrollProgressRail.tsx
│   │   │   ├── ScrollReveal.tsx
│   │   │   └── Sculpture3DCanvas.tsx  # Pure Three.js (lazy-loaded + full dispose)
│   │   ├── AnnouncementBar.tsx
│   │   ├── CartDrawer.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── NewsletterSection.tsx
│   │   ├── ProductCard.tsx         # Re-exports ProductTiltCard
│   │   ├── QuickViewModal.tsx
│   │   ├── SearchOverlay.tsx
│   │   ├── SkeletonCard.tsx
│   │   ├── StoreLayout.tsx
│   │   └── ToastContainer.tsx
│   ├── context/
│   │   └── StoreContext.tsx        # Single source of truth + localStorage sync
│   ├── data/
│   │   ├── collections.ts          # 12 electronics categories, testimonials, timeline
│   │   ├── orders.ts               # 5 seeded INR orders + 6-month revenue history
│   │   └── products.ts             # 14 electronics products w/ specs & warranties
│   ├── pages/
│   │   ├── AdminDashboard.tsx      # Lazy-loaded admin suite
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx        # Payment-free reservation form
│   │   ├── CollectionPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── OrderConfirmationPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── ShopPage.tsx            # Multi-facet filter (category/brand/price/rating/stock)
│   │   ├── StoryPage.tsx
│   │   └── WishlistPage.tsx
│   ├── types/index.ts              # All TypeScript domain contracts
│   ├── utils/format.ts             # en-IN INR formatter, discount %, CSV export, slugs
│   ├── App.tsx                     # Routes & React.lazy boundaries
│   ├── index.css                   # Tailwind v4 @theme tokens & keyframes
│   └── main.tsx
├── index.html                      # Google Fonts (Space Grotesk, Instrument Serif, Inter)
├── vite.config.ts                  # Tailwind plugin, manualChunks, chunkSizeWarningLimit
├── tsconfig.json / tsconfig.app.json
└── .oxlintrc.json
```

---

## 3. Routes, State & Data Contracts

### Client Routes (`src/App.tsx`)

| Route | Component | Loading | Notes |
| --- | --- | --- | --- |
| `/` | `HomePage` | Eager | Hero 3D sculpture loads lazily via `Suspense` |
| `/shop` | `ShopPage` | Eager | Supports `?category=`, `?filter=deals\|new\|bestsellers\|trending`, `?q=`, `?sort=` |
| `/collections/:slug` | `CollectionPage` | Eager | Matches all 12 `CollectionSlug` values |
| `/product/:slug` | `ProductDetailPage` | Eager | Zoom/pan gallery, specs grid, variant selector, reviews |
| `/cart` | `CartPage` | Eager | Quantity steppers, `WELCOME10`, shipping bar |
| `/checkout` | `CheckoutPage` | Eager | Validated address form — **no payment fields** |
| `/order-confirmation/:orderId` | `OrderConfirmationPage` | Eager | Looks up by `id` or `orderNumber` (`VC-2026-XXXX`); printable |
| `/wishlist` | `WishlistPage` | Eager | Saved IDs from `StoreContext.wishlist` |
| `/story` | `StoryPage` | Eager | Lab overview, warranty pillars, Bengaluru/Mumbai/Delhi hubs |
| `/admin` | `AdminDashboard` | **Lazy** | Loads `recharts` chunk on demand |

### `CollectionSlug` Values (12 Categories)

```ts
'smartphones' | 'laptops' | 'tablets' | 'headphones-earbuds' |
'smartwatches' | 'cameras' | 'gaming-accessories' | 'computer-accessories' |
'speakers' | 'smart-home' | 'monitors' | 'keyboards-mice'
```

### Core `Product` Schema (`src/types/index.ts`)

```ts
interface Product {
  id: string;
  sku: string;
  slug: string;
  brand: string;
  model: string;
  name: string;
  subtitle: string;
  collection: CollectionSlug;
  collectionLabel: string;
  price: number;                 // Sale price in INR (₹)
  compareAtPrice?: number;       // MRP in INR (auto-computes % OFF)
  rating: number;
  reviewCount: number;
  highlights: string[];
  warranty: string;
  images: string[];              // Local paths under /images/electronics/
  badge?: 'Best Seller' | 'New Launch' | 'Top Deal' | 'Trending' | 'Pro Pick';
  stock: number;
  availability: 'in_stock' | 'low_stock' | 'made_to_order' | 'out_of_stock';
  finishes: string[];
  selectedDefaultFinish: string;
  specs: { label: string; value: string }[];
  reviews: ProductReview[];
  createdAt: string;
}
```

### Code-Splitting & Build Output (`vite.config.ts`)

```ts
manualChunks(id) {
  if (id.includes('node_modules/three')) return 'three';
  if (id.includes('node_modules/recharts')) return 'charts';
  if (id.includes('node_modules/framer-motion')) return 'motion';
  if (id.includes('node_modules/react-router-dom')) return 'router';
}
```

- `chunkSizeWarningLimit: 600` (accommodates the isolated lazy-loaded `three` WebGL chunk at ~549 kB raw / ~136 kB gzip).
- **Important:** `Sculpture3DCanvas.tsx` uses vanilla `three` directly (not `@react-three/fiber`) to stay 100% compatible with React 19 and dispose all geometries, materials, `ResizeObserver`, and renderer resources cleanly on unmount.

---

## 4. Developer Recipes

### Add a New Electronics Product (Code)
1. Place product image(s) inside `public/images/electronics/`.
2. Append an object matching `Product` to `INITIAL_PRODUCTS` in `src/data/products.ts`.
3. Clear browser storage (or click **Admin → Store Settings → Reset Demo Data**) so `localStorage` reloads seed data.
*(Alternatively, add products at runtime from **`/admin` → Add Object** using the dynamic Specs editor & multi-image picker.)*

### Add a New Category
1. Add the slug to `CollectionSlug` in `src/types/index.ts`.
2. Add metadata to `COLLECTIONS` in `src/data/collections.ts`.
3. It automatically appears in the Header mega-menu, Footer, `/shop` filters, Home 12-category grid, and `/admin` category dropdown.

### Connect a Real Backend / PostgreSQL / S3 Later
This repository is currently **frontend-only**. To integrate a backend without rewriting UI components:
1. Keep the `useStore()` hook contract in `src/context/StoreContext.tsx` unchanged.
2. Add `VITE_API_URL=https://api.yourdomain.com` to `.env.local` (never commit secrets — only public URLs belong in `VITE_*` variables).
3. Replace seed reads and `setState` mutations inside `StoreContext.tsx` with `fetch(`${import.meta.env.VITE_API_URL}/...`)` calls.
4. For AWS S3 product image uploads, have the backend return pre-signed PUT URLs and store the resulting CloudFront/S3 HTTPS URLs in `product.images[]`.

### Environment Variables

No `.env` file is required today. When extending:

```env
# Optional — future backend integration only
VITE_API_URL=https://api.example.com
```

---

## 5. Deployment Playbook (AWS & Static Hosts)

> **Critical SPA Rule:** Because this app uses `BrowserRouter` (client-side routes like `/shop`, `/product/:slug`, `/admin`), **every hosting target MUST rewrite unknown non-file paths to `/index.html` with HTTP `200`**, otherwise refreshing nested URLs returns `404`.

### Deployment Architecture

```mermaid
flowchart LR
    Git["GitHub\nBothub-Harsh/E-commercial-website-"] --> Amp["AWS Amplify\nCI/CD Auto-Deploy"]
    Git --> GHA["GitHub Actions\nnpm ci && npm run build"]
    GHA --> S3["Amazon S3\nPrivate Bucket"]
    S3 --> CF["CloudFront CDN\nOAC + HTTPS + 403/404->index.html"]
    Amp --> Users["End Users\n/, /shop, /product/:slug, /admin"]
    CF --> Users
```

<details>
<summary><strong>Option A — AWS Amplify Hosting (Recommended, zero-ops CI/CD)</strong></summary>

1. AWS Console → **Amplify** → **Create new app** → **Host web app** → **GitHub**.
2. Select repository **`Bothub-Harsh/E-commercial-website-`**, branch **`main`**.
3. Use build specification (`amplify.yml` or console editor):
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
4. Deploy.
5. **Hosting → Rewrites and redirects** → add SPA rule:
   - **Source:** `</^[^.]+$|\.(?!(css|gif|ico|jpg|jpeg|js|mjs|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>`
   - **Target:** `/index.html`
   - **Type:** `200 (Rewrite)`

</details>

<details>
<summary><strong>Option B — Amazon S3 + CloudFront (Production CDN & Cache Control)</strong></summary>

**1. Build & upload with optimal cache headers:**
```bash
npm ci
npm run build

# Long-cache hashed assets (1 year, immutable)
aws s3 sync dist/assets/ s3://YOUR-BUCKET/assets/ --delete \
  --cache-control "public,max-age=31536000,immutable"

# Upload images (30-day cache)
aws s3 sync dist/images/ s3://YOUR-BUCKET/images/ --delete \
  --cache-control "public,max-age=2592000"

# Upload HTML & root files (never stale-cache index.html)
aws s3 sync dist/ s3://YOUR-BUCKET/ --exclude "assets/*" --exclude "images/*" \
  --cache-control "no-cache,no-store,must-revalidate"
```

**2. CloudFront setup:**
- Origin: S3 bucket with **Origin Access Control (OAC)** (keep S3 **Block all public access** ON).
- Default root object: `index.html`.
- Viewer protocol policy: **Redirect HTTP to HTTPS**.
- Compression: **Gzip + Brotli** enabled.
- **Error pages** → add custom error responses for BOTH **`403`** and **`404`**:
  - Response page path: `/index.html`
  - HTTP response code: **`200`**
  - Error caching minimum TTL: `0`

**3. Invalidate after deploy:**
```bash
aws cloudfront create-invalidation --distribution-id YOUR-DIST-ID --paths "/index.html" "/"
```

**4. Custom domain & SSL:** Request cert in **ACM (`us-east-1` for CloudFront)** → attach CNAME/Alias in **Route 53**.

</details>

<details>
<summary><strong>Option C — Docker + Nginx (Self-Hosted / ECS / EC2)</strong></summary>

```dockerfile
# Stage 1: Build
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Stage 2: Serve static SPA
FROM nginx:1.27-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
RUN printf 'server {\n  listen 80;\n  root /usr/share/nginx/html;\n  index index.html;\n  location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }\n  location / { try_files $uri $uri/ /index.html; }\n}\n' > /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

```bash
docker build -t volt-core-store .
docker run -p 8080:80 volt-core-store
```

</details>

<details>
<summary><strong>Option D — Vercel / Netlify (One-Line SPA Rewrite)</strong></summary>

- **Build command:** `npm run build` · **Output directory:** `dist`
- **Netlify** (`public/_redirects`): `/*    /index.html   200`
- **Vercel** (`vercel.json`):
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
  ```

</details>

<details>
<summary><strong>GitHub Actions CI/CD Snippet (S3 + CloudFront Auto-Deploy)</strong></summary>

```yaml
name: Deploy to AWS S3 & CloudFront
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci && npm run build
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ap-south-1
      - run: |
          aws s3 sync dist/ s3://${{ secrets.S3_BUCKET }} --delete
          aws cloudfront create-invalidation --distribution-id ${{ secrets.CF_DIST_ID }} --paths "/index.html" "/"
```

</details>

---

## 6. Pre-Deploy Verification Checklist

- [ ] `npm run build` exits `0` with zero TypeScript or Vite errors
- [ ] `npm run lint` reports `0` errors *(1 expected fast-refresh warning on `useStore` in `StoreContext.tsx`)*
- [ ] Direct navigation & browser refresh work on `/shop`, `/product/apple-iphone-16-pro-max-256gb`, `/cart`, `/checkout`, and `/admin`
- [ ] All 18 images under `/images/electronics/` return HTTP `200`
- [ ] Checkout flow contains **zero payment gateway inputs** and creates orders visible under `/admin`
- [ ] Mobile viewport (`390px`) has no horizontal overflow and draggable cards do not block scroll

---

## 7. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `npm.ps1 cannot be loaded` (Windows) | PowerShell execution policy | Use `npm.cmd` (e.g., `npm.cmd run dev`) |
| `>>` command not recognized | Pasted PowerShell continuation prompt | Run just `npm.cmd run preview` without `>>` |
| `404` when refreshing `/shop` or `/admin` | Missing SPA rewrite rule | Add `403`/`404` → `/index.html` (`200`) in Amplify / CloudFront / Nginx |
| Old products still appear in browser | Cached `localStorage` from prior build | Clear key `volt_core_electronics_v1` or click **Admin → Settings → Reset Demo Data** |
| 3D sculpture blank on old GPU / VM | WebGL disabled or unsupported | Component falls back automatically to an animated CSS gradient orb |
| Stale UI after new deploy | Cached `index.html` | Serve `index.html` with `no-cache` and invalidate CloudFront |

---

## Git Branches & Palette Reference

| Branch | Status | Purpose |
| --- | --- | --- |
| `main` | `origin/main` | Active **VOLT & CORE** electronics store & docs |
| `feat/digital-playground` | `origin/feat/digital-playground` | Prior playground design snapshot |
| `backup/luxury-showroom` | Local only | Preserved luxury editorial showroom snapshot |

| Electric Blue | Vivid Purple | Hot Pink | Neon Lime | Soft Lavender | Deep Midnight | Pure White |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `#4263FF` | `#8B5CF6` | `#FF4FA3` | `#C5F85C` | `#E9E2FF` | `#171629` | `#FFFFFF` |

---

<div align="center">

Repository: **[github.com/Bothub-Harsh/E-commercial-website-](https://github.com/Bothub-Harsh/E-commercial-website-)** · Maintained by **Harsh**

</div>
