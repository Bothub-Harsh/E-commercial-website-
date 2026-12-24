# HARROW & VALE

**Interactive 3D E-Commerce Storefront & Admin Dashboard**

Welcome to **HARROW & VALE** — a modern, interactive shopping website for home objects (ceramics, brass lighting, linen textiles, and leather travel goods) featuring a live **3D WebGL sculpture**, **draggable floating product cards**, an **interactive playground**, and a **built-in Admin Dashboard**.

> **Note:** Checkout collects **delivery details only** — there is **no payment gateway or card processing**. All data currently saves in your browser (`localStorage`), so you can test the full store and admin flow immediately with no backend setup.

---

## What Users Can Do

- **Spin a live 3D sculpture** in the hero section using mouse or touch.
- **Hold and drag floating product cards** around the hero and Floating Selections zone (with a **Reset** button).
- **Play in the Drag Playground** — move, rotate, resize, scatter, apply presets, or add products straight to the bag.
- **Inspect products up close** — drag to switch angles, zoom (`1.0×` → `2.4×`), drag to pan, and click material hotspots.
- **Browse, search & filter** products by category, availability, or price.
- **Save favorites** to a wishlist and leave customer reviews.
- **Shop & reserve orders** using the cart drawer, courtesy code **`WELCOME10`** (10% off), and free shipping over **$350**.
- **Print an order receipt** right after confirming an order.
- **Manage the store at `/admin`** — view charts & KPIs, add/edit/delete products, update order statuses, view clients, export orders as CSV, change shipping rules, or reset demo data.

---

## Website Pages

| URL | What It Shows |
| --- | --- |
| `/` | Interactive 3D homepage, playground, featured drops & story |
| `/shop` | Full catalog with search, category tabs, stock filter & sort |
| `/collections/:slug` | Collection showcase pages |
| `/product/:slug` | Product detail page with zoom/pan gallery, specs & reviews |
| `/cart` | Shopping bag with shipping progress bar & `WELCOME10` code |
| `/checkout` | Delivery address form & reservation confirmation (no payment) |
| `/order-confirmation/:orderId` | Printable order confirmation page |
| `/wishlist` | Saved favorite products |
| `/story` | Brand story, materials, timeline & showroom locations |
| `/admin` | Admin dashboard for products, orders, clients & settings |

---

## Run Locally (Easy Setup)

**Requirements:** Node.js 18+ and npm.

```bash
git clone https://github.com/Bothub-Harsh/E-commercial-website-.git
cd E-commercial-website-
npm install
npm run dev
```

Open in your browser:
- **Storefront:** `http://localhost:5173/`
- **Admin Dashboard:** `http://localhost:5173/admin`

> **Windows PowerShell tip:** If you see a script policy error with `npm`, use `npm.cmd` instead:
> ```powershell
> npm.cmd install
> npm.cmd run dev
> ```

### Commands Cheat Sheet

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Type-check and build production files into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally |
| `npm run lint` | Check code with Oxlint |

*(Use `npm.cmd` in place of `npm` on Windows PowerShell if needed.)*

---

## Deploy on AWS

Because **HARROW & VALE** builds into a static production folder (`dist/`), **no backend server is required** to deploy it on AWS. Pick either option below.

### Option 1: AWS Amplify Hosting *(Easiest — Auto-Deploy from GitHub)*

1. Open **AWS Amplify Console** → **Create new app** → **Host web app**.
2. Connect **GitHub** and select repository **`Bothub-Harsh/E-commercial-website-`**.
3. Choose the branch you want live (e.g., `main` or `feat/digital-playground`).
4. Confirm build settings (Amplify usually detects Vite automatically):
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
6. **Important for React Router URLs (`/shop`, `/product/...`, `/admin`):**
   Go to **Hosting** → **Rewrites and redirects** and add:
   - Source address: `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json|webp)$)([^.]+$)/>`
   - Target address: `/index.html`
   - Type: `200 (Rewrite)`

Every future `git push` to your connected branch automatically rebuilds and updates the live website.

---

### Option 2: Amazon S3 + CloudFront *(Best for Production Speed & Custom Domains)*

1. **Build the website locally:**
   ```bash
   npm ci
   npm run build
   ```
   *(On Windows PowerShell use `npm.cmd`.)* This creates the ready-to-host files in `dist/`.

2. **Create an S3 bucket:**
   - Go to **AWS S3** → **Create bucket** (pick a unique name, e.g., `harrow-and-vale-store`).
   - Keep **Block all public access** enabled when serving through CloudFront (recommended).

3. **Upload `dist/` to S3:**
   ```bash
   aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete
   ```

4. **Create a CloudFront distribution:**
   - **Origin domain:** Select your S3 bucket.
   - **Origin access:** Choose **Origin access control (OAC)** and let AWS update the S3 bucket policy.
   - **Default root object:** `index.html`
   - **Viewer protocol policy:** `Redirect HTTP to HTTPS`

5. **Add SPA fallback so page refreshes work on `/shop`, `/product/...`, and `/admin`:**
   In CloudFront → **Error pages** → **Create custom error response** (add both `403` and `404`):
   - Response page path: `/index.html`
   - HTTP Response code: `200: OK`

6. **Update the live site after changes:**
   ```bash
   npm run build
   aws s3 sync dist/ s3://YOUR-BUCKET-NAME --delete
   aws cloudfront create-invalidation --distribution-id YOUR-DIST-ID --paths "/*"
   ```

7. *(Optional)* Connect a custom domain via **AWS Certificate Manager (ACM)** SSL certificate + **Route 53**.

### Future Backend Note
This version runs 100% in the browser using `localStorage`. If you add a backend later (e.g., Node.js/Express + database), you can host it on **AWS App Runner**, **Elastic Beanstalk**, or **EC2**, store product images in **S3**, and pass its API URL to the frontend using an environment variable (`VITE_API_URL`) in Amplify or before `npm run build`.

---

## Simple Folder Guide

```text
public/images/             Local product & editorial photos (12 JPGs)
src/
  components/
    playground/            3D sculpture, hero, draggable playground, tilt cards & gallery
    Header.tsx             Navigation bar, dropdown menu & mobile drawer
    CartDrawer.tsx         Slide-over shopping bag
    QuickViewModal.tsx     Quick product preview popup
    SearchOverlay.tsx      Instant catalog search
    Footer.tsx             Site footer
  context/
    StoreContext.tsx       Shared state & localStorage persistence
  data/                    Seeded products, collections & sample orders
  pages/                   Homepage, Shop, Product Details, Cart, Checkout, Admin, etc.
  App.tsx                  All website routes & lazy loading
  index.css                Colors, fonts & animations
```

---

## Tech Stack

- **UI:** React 19, TypeScript, Tailwind CSS v4, Lucide Icons
- **3D & Animations:** Three.js (WebGL), Framer Motion
- **Routing & Charts:** React Router v7, Recharts
- **Build Tool:** Vite 8 & Oxlint
- **Color Palette:** Electric Blue `#4263FF` · Vivid Purple `#8B5CF6` · Hot Pink `#FF4FA3` · Neon Lime `#C5F85C` · Soft Lavender `#E9E2FF` · Deep Midnight `#171629` · Pure White `#FFFFFF`

---

## Git Branches

| Branch | Description |
| --- | --- |
| `main` | Original initial phase (`origin/main`) |
| `backup/luxury-showroom` | Previous classic luxury showroom design |
| `feat/digital-playground` | Current interactive 3D digital playground design |

---

## Author

Built by **Harsh** — Repository: `https://github.com/Bothub-Harsh/E-commercial-website-.git`
