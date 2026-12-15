# NF FRAGRANCE

A premium, editorial storefront for four signature Eau de Parfum fragrances, built with Next.js, React, TypeScript, and Tailwind CSS.

> **Project status:** Frontend-only storefront. Orders are prepared in the browser and handed off to WhatsApp for manual confirmation. There is no backend, database, live payment gateway, or persistent order storage.

---

## Overview

NF FRAGRANCE is an independent fragrance brand website presenting four signature compositions — **Noir Ascent**, **Blue Current**, **Aura Bloom**, and **Unchained** — through a minimal, mobile-first shopping experience.

The interface follows a modern-luxury direction: warm neutral tones, editorial typography, generous spacing, and product photography as the primary visual focus. Pricing and checkout conventions are tailored to the Indian market, with INR formatting and Indian address fields.

The current application provides a complete frontend shopping flow: browse the collection, select a fragrance and size, manage a shopping bag, enter delivery details, choose a payment preference, and prepare an order message for WhatsApp. The customer must send that message manually; the website does not transmit or store the order.

---

## Signature Collection

| # | Fragrance | Profile | Personality | Sizes |
| :--- | :--- | :--- | :--- | :--- |
| 01 | **Noir Ascent** | Woody · Spicy · Warm | Dark · Bold · Addictive | 20 ml / 50 ml |
| 02 | **Blue Current** | Fresh · Aquatic · Aromatic | Crisp · Fresh · Energizing | 20 ml / 50 ml |
| 03 | **Aura Bloom** | Elegant · Floral | Elegant · Refined · Graceful | 20 ml / 50 ml |
| 04 | **Unchained** | Edgy · Magnetic | Edgy · Magnetic · Unconventional | 20 ml / 50 ml |

Confirmed olfactory notes are displayed for **Noir Ascent** (Lavender, Cardamom, Artemisia) and **Blue Current** (Mint, Sea Breeze, Clean Woods). No notes are fabricated for Aura Bloom or Unchained; those products present their confirmed profile and personality copy instead.

Current catalog pricing is **₹300 for the 20 ml Pocket Flacon** and **₹700 for the 50 ml Collector Decanter**.

---

## Features

### Storefront

- Editorial homepage with a cinematic hero banner, the four-fragrance signature grid, alternating product showcases, and a brand statement section.
- Sticky navigation with announcement bar, shopping bag indicator, and a responsive mobile menu.
- Shop All page with fragrance-family filters, curated and price-based sorting, product cards, and a quick-add size selection modal.
- Dynamic product detail pages for all four fragrances, including:
  - Large product imagery with provenance details
  - 20 ml / 50 ml size selection
  - Quantity controls
  - Add to Bag and Buy It Now actions
  - Olfactory pyramid where confirmed notes exist, with a graceful profile fallback otherwise
  - Fragrance description, shipping, and atelier accordions
  - Related fragrance recommendations
  - Sticky mobile purchase bar

### Shopping Bag

- Slide-over cart drawer and a dedicated `/cart` page.
- Quantity adjustments and item removal.
- Live subtotal calculation with INR formatting.
- Cart persistence in browser `localStorage`, with catalog revalidation on reload.
- Product recommendations on the cart page.

### Checkout

- Guest checkout form with customer contact and Indian delivery address fields.
- Client-side validation for 10-digit Indian mobile numbers and 6-digit PIN codes.
- State selection for supported delivery states.
- Payment preference selection: Cash on Delivery or Online Payment.
- Itemised order summary and INR totals.
- Order handoff to WhatsApp with a pre-filled order message.
- Popup-blocked fallback so the customer can still open the WhatsApp message.

### Design System

- Warm ivory, charcoal, taupe, and muted gold palette.
- EB Garamond headings paired with Inter body text via `next/font`.
- Square-cornered editorial components, hairline borders, and restrained hover transitions.
- Design tokens defined in Tailwind CSS v4 via `frontend/src/app/globals.css`.

---

## WhatsApp Checkout Workflow

Orders are prepared on the website and completed through WhatsApp. There is no integrated payment or order-processing service.

1. The customer adds one or more fragrances to the shopping bag.
2. On `/checkout`, the customer enters contact details and a delivery address, then selects a payment preference.
3. The customer chooses one of two payment preferences:

   | Preference | Meaning |
   | :--- | :--- |
   | **Cash on Delivery (COD)** | The customer pays in cash when the order is delivered. |
   | **Online Payment** | No payment is taken on the website. The business shares a payment link on WhatsApp after receiving the order request. |

4. Selecting **Continue to WhatsApp** generates an order reference in the form `NF-YYYYMMDD-XXXX` and opens WhatsApp with a pre-filled message containing:
   - Customer name, phone, and email
   - Delivery address, city, state, and PIN code
   - Each item, size, quantity, and line total
   - Order total
   - Selected payment preference
5. **The customer must press Send in WhatsApp to submit the order.** The website only prepares the message; it does not send it automatically.
6. The business confirms availability, shipping details, and payment arrangements directly on WhatsApp.
7. The shopping bag remains saved locally in the browser until the customer clears it or completes the order.

**Important:** the website does not charge the customer, verify payments, or persist orders. The WhatsApp message is the order request, and confirmation happens manually.

The business WhatsApp number and message templates are configured in `frontend/src/lib/whatsapp.ts`.

---

## Technology Stack

| Technology | Role |
| :--- | :--- |
| **Next.js 16.4.6** | Application framework using the App Router |
| **React 19.3.0** | UI components and client-side interactions |
| **TypeScript 5** | Typed application code with strict mode enabled |
| **Tailwind CSS 4.3.3** | Styling, design tokens, and responsive layout |
| **next/font** | Self-hosted EB Garamond and Inter font loading |
| **lucide-react** | Interface icons |
| **clsx + tailwind-merge** | Conditional class composition |
| **ESLint 9 + eslint-config-next** | Linting |
| **npm** | Dependency management (`frontend/package-lock.json`) |

No runtime environment variables are required by the current application.

---

## Project Structure

```text
NF_Fragrance/
├── .gitignore                     # Repository-wide ignore rules
├── README.md                      # This document
├── prd.md                         # Product requirements document
├── IMPLEMENTATION_PLAN.md         # Proposed architecture and implementation plan
└── frontend/                      # Next.js application
    ├── public/
    │   └── images/                # Product photography and brand logo
    ├── src/
    │   ├── app/                   # App Router routes
    │   │   ├── page.tsx           # Homepage
    │   │   ├── shop/              # Shop All
    │   │   ├── product/[slug]/    # Product detail pages
    │   │   ├── cart/              # Full shopping bag page
    │   │   └── checkout/          # Checkout and WhatsApp handoff
    │   ├── components/            # Layout, home, product, cart, shop, checkout UI
    │   ├── context/               # Cart state and localStorage persistence
    │   └── lib/                   # Catalog data, INR formatting, WhatsApp helpers
    ├── website_design/            # Reference design HTML and screenshots
    ├── package.json
    └── README.md                  # Framework-generated Next.js README
```

---

## Getting Started

### Prerequisites

- **Node.js 20.9 or newer** (required by Next.js 16)
- **npm** (the frontend includes a `package-lock.json`)

### Installation

From the project root:

```bash
cd frontend
npm install
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

No `.env` file or environment variables are currently required.

### Available Scripts

Run these from the `frontend/` directory:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

---

## Architecture and Limitations

### Current Architecture

```text
Browser
  ├── Next.js App Router pages
  ├── Static product catalog: frontend/src/lib/data/products.ts
  ├── Cart state: React Context + localStorage
  └── Checkout form → wa.me deep link → WhatsApp → manual order handling
```

The application is a single Next.js frontend. Product data is static, cart state lives in the browser, and order fulfilment is coordinated outside the application through WhatsApp.

### Current Limitations

- **No backend or database.** There are no API routes, server actions, database tables, or server-side order records.
- **No live payment gateway.** No payment provider is integrated. The "Online Payment" option only records a preference for the business to share a payment link manually.
- **No persistent order storage or confirmation page.** The order reference is generated in the browser and is not saved.
- **No inventory management, customer accounts, authentication, or admin dashboard.**
- **Static catalog.** Products, variants, prices, and availability are maintained in `frontend/src/lib/data/products.ts`.
- **Browser-only cart.** Clearing browser storage removes the saved bag.
- **Client-side validation only.** Checkout fields use HTML validation; there is no server-side verification.
- **Hard-coded business configuration.** The WhatsApp number and message templates live in source code.
- **Unused checkout components.** Dummy payment and order-confirmation components exist under `frontend/src/components/checkout/` but are not connected to any route.
- **Unused checkout preference field.** The WhatsApp updates opt-in checkbox is displayed but is not included in the handoff message or persisted.
- **No automated tests, CI pipeline, or deployment configuration.**
- **Incomplete secondary pages.** About Us and Contact link to homepage sections, while Privacy Policy, Terms & Conditions, and Shipping & Returns are displayed as non-linked labels.

---

## Roadmap

The following items are **planned only** and are **not implemented** in the current codebase. Backend, payment, and deployment proposals originate from `IMPLEMENTATION_PLAN.md`.

### Commerce Platform

- Persistent product, variant, order, and inventory data in a database (Supabase PostgreSQL is proposed in the planning document).
- Server-side order creation, price verification, and stock validation.
- Order confirmation pages and order history.
- Payment gateway integration with server-side verification and webhook handling (Razorpay is proposed in the planning document).
- Formal COD order management and fulfilment status tracking.

### Operations

- Administrative dashboard for orders, fulfilment status, and inventory.
- Customer authentication and account management.
- Email and WhatsApp order notifications.

### Hardening and Quality

- Server-side validation and rate limiting for checkout endpoints.
- Configuration of business contact details through environment variables.
- Integration or removal of the currently unused dummy payment components.
- Automated tests, CI checks, and production deployment.

### Content and Compliance

- Dedicated About and Contact pages.
- Privacy Policy, Terms & Conditions, and Shipping & Returns pages.
- Expanded state coverage and delivery information.

---

## Documentation

| Document | Purpose |
| :--- | :--- |
| [`prd.md`](prd.md) | Brand direction, design requirements, and product specifications |
| [`IMPLEMENTATION_PLAN.md`](IMPLEMENTATION_PLAN.md) | Proposed architecture, database schema, payment flow, and delivery roadmap |
| [`frontend/website_design/`](frontend/website_design/) | Reference design HTML and screenshots used to build the interface |
| [`frontend/website_design/design/DESIGN.md`](frontend/website_design/design/DESIGN.md) | Design tokens, typography, spacing, and component guidance |
| [`frontend/README.md`](frontend/README.md) | Framework-generated Next.js frontend notes |
