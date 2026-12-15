# NF FRAGRANCE — Complete Architecture & Implementation Plan
**Document Version:** 1.0.0  
**Status:** Approved for Technical Review / Ready for Implementation  
**Target Platform:** Luxury Niche Perfumery E-Commerce (Web & Mobile Web)  
**Primary References:** `prd.md` & Google Stitch Design Suite (`stitch_luxury_perfume_e_commerce_platform`)

---

## 1. Executive Project Overview

**NF FRAGRANCE** is an independent luxury haute parfumerie maison offering four signature bespoke extrait de parfum creations:
1. **Noir Ascent** (Woody | Spicy | Warm)
2. **Blue Current** (Fresh | Aquatic | Aromatic)
3. **Aura Bloom** (Elegant | Floral)
4. **Unchained** (Edgy | Magnetic)

The objective is to translate the high-fashion editorial design produced in **Google Stitch** into a high-performance, accessible, responsive, and secure e-commerce application. The platform balances aesthetic restraint (generous whitespace, classical serif typography, architectural 0px corners, tactile linen/travertine textures) with a modern technical backbone: server-rendered Next.js App Router, Supabase PostgreSQL, guest checkout with Indian localization (INR, states, PIN codes), server-verified Razorpay payments, and a bespoke administrative command center.

This document serves as the single source of truth for technical architecture, database schema, design mapping, milestone sequencing, security posture, risk mitigation, and technical review before any code is written.

---

## 2. Existing Project Inspection

- **Workspace Path:** `/Users/affanqureshi/Downloads/NF_Fragrance`
- **Current Files:**
  - `prd.md`: Comprehensive product requirements specification defining brand identity, 6 homepage sections, PDP architecture, e-commerce flow, styling rules, and constraints.
- **Current Technical State:**
  - Fresh workspace; no Node.js/package.json, git repo, or framework files initialized yet.
  - Zero technical debt or legacy configuration conflicts. Clean slate for a standardized Next.js setup.

---

## 3. Google Stitch Design Inventory

Inspection of `/Users/affanqureshi/Downloads/stitch_luxury_perfume_e_commerce_platform` verified four core design modules:

### 3.1 Design Artifacts & Screen Inventory

| Module / Screen | Files Present | Verified Contents |
| :--- | :--- | :--- |
| **`nf_fragrance_atelier/`** | `DESIGN.md` | **Design System Specifications:** Complete token definitions, color palette (hex values), typography scales (`EB Garamond` display, `Inter` body/labels), 12-column desktop / 4-column mobile grids, 0px border-radius architectural posture, elevation strategy (hairline borders instead of drop shadows), and component patterns (buttons, input fields, note pyramids, accordion specs). |
| **`nf_fragrance_home/`** | `screen.png`, `code.html` (367 lines) | **Full Homepage Implementation:**<br>1. Announcement bar (complimentary express shipping & discovery vials)<br>2. Sticky header navigation with brand monogram, shop links, search, bag badge, and user icon<br>3. Cinematic full-bleed hero banner (`SCENT THAT DEFINES YOU.` with dual CTAs)<br>4. Signature Fragrances 2-column mobile / 4-column desktop grid with notes and CTAs<br>5. Alternating editorial showcases (Noir Ascent dark contrast block, Blue Current azure block, Aura Bloom linen block, Unchained chiaroscuro block)<br>6. Brand statement & interactive Scent Finder pill<br>7. Maison luxury footer with concierge & WhatsApp touchpoint |
| **`nf_fragrance_noir_ascent/`** | `screen.png`, `code.html` (377 lines) | **Product Detail Page (PDP):**<br>1. Editorial breadcrumbs<br>2. High-fashion gallery carousel with slide counter overlay (Bottle on travertine, macro raw ingredients, bespoke unboxing box)<br>3. Product meta, price (₹4,850), and flacon size selector (10ml, 50ml, 100ml)<br>4. Quantity stepper, "Add to Bag", and "Buy Now" ghost button<br>5. Olfactory Architecture pyramid (Top: Lavender, Heart: Cardamom, Base: Artemisia)<br>6. Personality narrative & performance accordions (Shipping specs, Discovery duo, Sillage metrics)<br>7. Related fragrances carousel and sticky bottom mobile purchase drawer |
| **`nf_fragrance_bag_checkout/`** | `screen.png`, `code.html` (311 lines) | **Bag & Unified Checkout:**<br>1. Complimentary discovery perk milestone bar (₹5,000 threshold)<br>2. Interactive bag item tiles with quantity controls and dynamic totals<br>3. Complimentary Discovery Duo gift confirmation card<br>4. Guest checkout form with Indian localization (+91 mobile, WhatsApp updates opt-in, email, PIN code, state dropdown)<br>5. Payment protocol selector (Razorpay UPI/Cards/Netbanking vs. COD)<br>6. Itemized order summary ledger and Maison guarantee pillars |

### 3.2 Verified Asset & Photography Inventory

All imagery is production-grade, art-directed campaign photography hosted on Google's high-speed CDN:
- **Logo:** `https://lh3.googleusercontent.com/aida/ALJJyrAv2hYKFtlFXrvUAXdOtxwNrQDUWhV8xyb9xirOCTIy0zfHsJ8mfVPy0gOuzOtnISyE3tJBmPKx_P6GfcYMXqiQjt5x_2QlSt0s7qkiuShQTD3PEGotp1uT5Ixprp2yBKRHNkKjyssHd2TW6bx4JxmX6dkHuJrZkZkn9zAqYLV-WK5by2Sl-BGijrTZgBd7lCxoCjgcYC3_1Pp5CrmXLdLJD7zV3FiTXRE4xvwICWJv`
- **Noir Ascent Bottle (Travertine):** `https://lh3.googleusercontent.com/aida-public/AB6AXuBqZ-x6dtIcj--okwONPtZklYEAE9NsrqGVu5WUT6VLVDbKuHeQOvh4FaklcqIJEuYoPVVcB0i-0lSkG1iRbDByd0sgRqXZFv2ZHlZkNlwvUnvyEuC1U0Yd57cgvmFvkruE6jis7JBBi33l9fTd1CscJvrnJn4SFMhZDk-72HxRCPlClQvvWSwY_wRU9Z2rIYZNywHTlz8F6LC7ChiHHEd-j6oyG4BXOLAjIb8IMQQ`
- **Noir Ascent Raw Ingredients Macro:** `https://lh3.googleusercontent.com/aida-public/AB6AXuCu3YyQlcwOA7g_xjeLzuasGZzsAQcrM9UjbtkFjHay1GrkmKflxyg1bzIxovqTGF1N7HTAMjC_Oyd8HGi40y84t5hRoYH95uQVrJmdu7G9haq6CRYAqZ7F8wkv7a27u2pj7aCl5e0JtJxKhN7LgOalidKGR3ocrBmPNjKOStnurEngOdnXvjHNggjxjop0AmOcZEaSs-wkm6ejaXN7LJPWm42DuxmgPj4C7VbqH30`
- **Noir Ascent Bespoke Box:** `https://lh3.googleusercontent.com/aida-public/AB6AXuB0OTXi8H5OE-XaGF8CvcRfHMHBFXZPihu4UgntJjrwF8IjRPi0kjgdOuPPfoM7NvDG8mk5lVk-LKSZ4hY7lblOtyozk3cJFKpguCYeYsKsjH0waXajSa-wH9PHiUPgqPQo_xg0EnY5hPcTk3fvsOqcLXp1DDstyv3xXLNRnvePoyD1wEXkxv4dRUTg2PdoIuE_wuKPyY9ip_8aLG-Fx1bs9bUeNrSzWxth2J49JlQ`
- **Blue Current Bottle (Azure Water Reflection):** `https://lh3.googleusercontent.com/aida-public/AB6AXuDj3XjL46WXrsfh3748rRhwQtgVk05Eqi_j3np94Fr3qq6SxFKZt81C4-AjPXMgPEY-Qs7OlkFJS5JgaOQLEWNTWB0ejobprrPOdx-4mv1Dl9FsVgy5jj61a4oiUt0JsH23lp1gQNfeOEF-USxodiq2QjYqkYF5mdF65SWoLTqf2oGzypsFkd0IlxUV4DaWxTpHx85fWGIPPVUFKSYXinwX1-UngsTnh28HWfpV29I`
- **Aura Bloom Bottle (Sunlight Linen):** `https://lh3.googleusercontent.com/aida-public/AB6AXuD1DwJvWtAkMV7z2mcbb4Ga1CA5Kxf9fkER7zSKKcDbBIDTC3iyGh-yP4QAZTtUVspWWfpr5LksMZBQMVC3e9DIQ5hrbWGP6vdiuXn2pdfslWuxpa8modZlCzyU3OL2Ri7CZUnRiy1Oe-A53MF4t9rTnPNl5ABt6cHa8x7tUJEuRvjGKvateuh6pa005oPB-fMhBI76KpcFVUusZp_hldpuDmFR_wFKDc32fg7ooZ0`
- **Unchained Bottle (Rough Concrete Pedestal):** `https://lh3.googleusercontent.com/aida-public/AB6AXuA-X8knL3gYKhLnclVmN9Uv5NsLSK1uG-MeDMAhpF2556sxVfcuLTiGfclhjL0V_Er8NsftITpReuunYVgs9AnW1spqnrpwh9WNw_MK32R5FImqz7Cl1uSbswSTVBoUMzXO9U4vCJctDuZyvPdR070G8hpFUw2v4wuWB-o05nigwgZ5rCzmsmXaE5ka-OWv_T-Focc0wCof3-ZIMqJuQHWaFiE2wej5PrnppZrlm0Y`

---

## 4. Recommended Technology Stack & Justification

| Technology | Purpose | Necessity Assessment & Justification |
| :--- | :--- | :--- |
| **Next.js (App Router, React 19 / 18)** | Core Web Framework | **Essential.** Enables hybrid static generation (SSG) for high-speed editorial landing pages and dynamic server-side rendering (SSR) for real-time inventory and cart validation. Built-in Next.js Image Optimization ensures lightning-fast load times for large campaign photos. |
| **TypeScript (Strict Mode)** | Type Safety | **Essential.** Guarantees strict contracts across product catalog, Indian address models, Razorpay payloads, and database records. Prevents runtime property access bugs. |
| **Tailwind CSS (v3/v4)** | Styling Engine | **Essential.** Perfectly absorbs the Google Stitch design tokens (colors, font families, letter spacing, ghost borders) without stylesheet bloat. |
| **Lucide React** | Icons | **Essential.** Modern, clean line-art icon set matching the minimalist editorial look (replacing heavyweight Google Material icon sheets). |
| **Framer Motion** | Micro-interactions | **Essential.** Handles luxury-grade subtle fade-ins, slide-overs (cart drawer), and accordion expansions without heavy layout shifts. |
| **shadcn/ui (radix-ui primitives)** | Accessible Headless UI | **Highly Selective.** Only use headless primitives (Dialog, Accordion, Dropdown) with styles stripped down to match the strict 0px border-radius and Stitch tokens. Do not import standard default themes. |
| **Supabase (PostgreSQL)** | Managed Database | **Essential.** Provides enterprise-grade PostgreSQL with JSON support, relational integrity, row-level security (RLS), and real-time triggers for inventory. |
| **Supabase Auth** | Admin / Customer Auth | **Essential.** Secure JWT-based authentication for administrative dashboard access and customer accounts. |
| **Supabase Storage** | Digital Assets CDN | **Recommended.** Serves as persistent, authenticated storage for uploaded marketing banners and user invoice PDFs. |
| **Razorpay SDK** | Indian Payment Gateway | **Essential.** Primary payment rail in India supporting UPI (Google Pay, PhonePe, Paytm), Netbanking (50+ banks), Credit/Debit cards, and EMI. |
| **Zod** | Schema Validation | **Essential.** Enforces strict server-side validation for phone numbers (+91 10-digit), PIN codes (6-digit Indian PIN codes), and checkout payloads. |
| **Vercel** | Hosting & Edge Delivery | **Essential.** Zero-configuration deployment for Next.js with global Edge Network, SSL, and serverless API execution. |

*Technologies Excluded as Unnecessary:* Redux (overkill; React Context with LocalStorage sync is sufficient for 4 products), Prisma/Drizzle (Supabase client/pg provides direct, lightweight typed query access without heavy ORM compilation overhead).

---

## 5. Complete Application Architecture

### 5.1 Architecture Diagram

```
+-----------------------------------------------------------------------------------+
|                                  CLIENT LAYER                                     |
|  [ Next.js App Router Client Components ]                                         |
|  - CartDrawer & Context (LocalStorage synced)                                     |
|  - ProductGallery (Framer Motion carousel + counter)                              |
|  - AddressForm & Checkout UI (Client Zod validation)                              |
|  - Razorpay Standard Checkout SDK Modal                                           |
+----------------------------------------+------------------------------------------+
                                         | HTTPS (JSON / Server Actions)
                                         v
+-----------------------------------------------------------------------------------+
|                             NEXT.JS SERVER / API LAYER                            |
|  - Route Handlers: /api/checkout, /api/razorpay/verify, /api/webhooks/razorpay    |
|  - Server-side Price & Stock Verification (Never trust client prices)             |
|  - Cryptographic Signature Verification (crypto.createHmac with razorpay_secret)  |
|  - Admin Protected Routes (Middleware JWT verification)                          |
+----------------------------------------+------------------------------------------+
                                         | Service Role / Auth JWT
                                         v
+-----------------------------------------------------------------------------------+
|                              SUPABASE MANAGED SERVICES                            |
|  +--------------------------+  +--------------------------+  +------------------+ |
|  |     PostgreSQL 15        |  |      Supabase Auth       |  | Supabase Storage | |
|  | - Products & Variants    |  | - Admin Credentials      |  | - Flacon Photos  | |
|  | - Orders & Order Items   |  | - Session Tokens         |  | - Invoice PDFs   | |
|  | - Inventory Movements    |  |                          |  |                  | |
|  | - Webhook Audit Logs     |  |                          |  |                  | |
|  +--------------------------+  +--------------------------+  +------------------+ |
+-----------------------------------------------------------------------------------+
                                         ^
                                         | Webhooks / REST
                                         v
+-----------------------------------------------------------------------------------+
|                               EXTERNAL SERVICES                                   |
|  - Razorpay Payment APIs & Webhook Dispatcher                                     |
|  - WhatsApp Business Cloud API / Resend Email (Order confirmations)               |
+-----------------------------------------------------------------------------------+
```

### 5.2 Frontend Component & Layout Architecture

```text
src/
├── app/
│   ├── layout.tsx                     # Root layout: fonts, global CartProvider, metadata
│   ├── page.tsx                       # Homepage (Stitch 1:1)
│   ├── shop/
│   │   └── page.tsx                   # Shop All catalog with olfactory family filtering
│   ├── product/
│   │   └── [slug]/
│   │       └── page.tsx               # Dynamic PDP for all 4 scents
│   ├── cart/
│   │   └── page.tsx                   # Dedicated Cart view (fallback for non-JS/direct link)
│   ├── checkout/
│   │   └── page.tsx                   # Unified Guest Checkout flow
│   ├── order-confirmation/
│   │   └── [id]/
│   │       └── page.tsx               # Archival Invoice & Order receipt
│   ├── admin/
│   │   ├── login/page.tsx             # Secure admin credential entry
│   │   ├── page.tsx                   # Admin metrics & sales overview
│   │   ├── orders/page.tsx            # Order fulfillment & status updates
│   │   └── inventory/page.tsx         # Real-time stock adjuster
│   └── api/
│       ├── checkout/route.ts          # Order creation & stock reservation
│       ├── razorpay/
│       │   ├── order/route.ts         # Generates Razorpay order_id
│       │   └── verify/route.ts        # Verifies signature & finalizes order
│       └── webhooks/
│           └── razorpay/route.ts      # Asynchronous webhook handler for payment capture
├── components/
│   ├── layout/
│   │   ├── AnnouncementBar.tsx        # Top shipping announcement
│   │   ├── Navbar.tsx                 # Sticky navigation, logo, cart indicator
│   │   ├── MobileMenu.tsx             # Slide-in mobile navigation sheet
│   │   └── Footer.tsx                 # Maison luxury footer & concierge
│   ├── home/
│   │   ├── HeroBanner.tsx             # Cinematic hero section
│   │   ├── SignatureGrid.tsx          # 4-product responsive showcase grid
│   │   ├── ProductCard.tsx            # Minimalist product card (0px radius, hover effect)
│   │   ├── EditorialShowcase.tsx      # Alternating deep narrative sections
│   │   └── BrandStatement.tsx         # Manifesto & Scent Finder pill
│   ├── product/
│   │   ├── ProductGallery.tsx         # High-resolution carousel with counter
│   │   ├── SizeSelector.tsx           # 10ml, 50ml, 100ml selection chips
│   │   ├── QuantityStepper.tsx        # Minimalist counter (- 1 +)
│   │   ├── OlfactoryPyramid.tsx       # Top, Heart, Base tiered accord display
│   │   ├── ProductAccordions.tsx      # Delivery, Discovery vials, Sillage specs
│   │   └── StickyMobileBar.tsx        # Mobile fixed bottom quick-checkout bar
│   ├── cart/
│   │   ├── CartDrawer.tsx             # Slide-over cart preview
│   │   ├── CartItemRow.tsx            # Line-item row with quantity stepper
│   │   └── DiscoveryPerkBar.tsx       # Tiered perk progress tracker
│   ├── checkout/
│   │   ├── AddressForm.tsx            # Indian fields (+91 phone, PIN code, State)
│   │   ├── PaymentSelector.tsx        # Razorpay vs COD toggle
│   │   └── OrderSummaryLedger.tsx     # Breakdown: subtotal, taxes, shipping, perks
│   └── ui/                            # Headless Radix components with bespoke Stitch CSS
├── context/
│   └── CartContext.tsx                # Client cart state (add, update, remove, clear, coupon)
├── lib/
│   ├── data/
│   │   └── products.ts                # Immutable fallback & seed catalog for the 4 perfumes
│   ├── supabase/
│   │   ├── client.ts                  # Public anon client for browser
│   │   └── server.ts                  # Server client with cookies support
│   ├── razorpay.ts                    # Server-side Razorpay SDK instance
│   └── utils.ts                       # Formatters (INR currency, dates, class merger)
└── types/
    ├── product.ts                     # Types for perfumes, variants, olfactory notes
    ├── cart.ts                        # Cart items, perks, pricing calculation
    ├── order.ts                       # Customer address, order status, order items
    └── razorpay.d.ts                  # Razorpay window & response declarations
```

---

## 6. Google Stitch Design Implementation Plan

### 6.1 Design Tokens Mapping (`DESIGN.md` -> Tailwind CSS)

To mirror Google Stitch exactly, `tailwind.config.ts` will extend the design tokens defined in `DESIGN.md`:

```typescript
// Architectural Color Tokens
colors: {
  canvas: '#FCF9F2',               // Warm Ivory root background
  surface: {
    DEFAULT: '#FCF9F2',
    low: '#F6F3EC',
    container: '#F1EEE7',
    high: '#EBE8E1',
    highest: '#E5E2DB',
    pure: '#FFFFFF',
  },
  primary: {
    DEFAULT: '#10100D',            // Deep Charcoal text / accents
    container: '#252522',          // Dark contrast modules
  },
  secondary: {
    DEFAULT: '#6C5C45',            // Muted Warm Taupe
    container: '#F3DCC0',          // Subtle golden accent
    fixed: '#F6DFC3',
  },
  outline: {
    DEFAULT: 'rgba(37, 37, 34, 0.10)', // 1px Ghost hairline
    variant: '#C8C7BE',
    taupe: '#A08D74',
  }
},
fontFamily: {
  serif: ['var(--font-eb-garamond)', 'EB Garamond', 'Georgia', 'serif'],
  sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
},
borderRadius: {
  none: '0px',                     // Strict 0px rule across all elements
}
```

### 6.2 Screen-to-Page Mapping & Missing Screen Resolution

| Screen Name | Stitch Source | Implementation Strategy |
| :--- | :--- | :--- |
| **Homepage** | `nf_fragrance_home/code.html` | Direct 1:1 translation into React components. Reuses exact CDN images, typography sizes (`display-lg`: 56px, `headline-lg`: 40px), and layout structure. |
| **Shop All** | Derived from `nf_fragrance_home` | Dedicated page at `/shop` featuring a 4-column desktop / 2-column mobile grid of all signature fragrances, equipped with filter tabs (*All*, *Woody*, *Fresh*, *Floral*, *Edgy*). Uses the exact product card component from the homepage. |
| **Product Detail Page (PDP)** | `nf_fragrance_noir_ascent/code.html` | Dynamic template at `/product/[slug]` serving all 4 fragrances. Renders gallery carousel, size selection chips (10ml, 50ml, 100ml), quantity stepper, Olfactory Pyramid, and specification accordions. |
| **Unified Cart & Checkout** | `nf_fragrance_bag_checkout/code.html` | Implemented both as an accessible slide-over `CartDrawer` and a dedicated `/checkout` page. Integrates Indian phone (+91), 6-digit PIN code lookup, state dropdown, WhatsApp updates toggle, and Razorpay modal triggers. |
| **Order Confirmation / Receipt** | *Missing in Stitch* (Derived from Design System) | Designed using `DESIGN.md` tokens: Warm Ivory paper canvas, 1px ghost hairline borders, Deep Charcoal typography, order reference number (`NF-ORD-XXXX`), itemized table, estimated delivery timeline, and a WhatsApp concierge CTA. |
| **Admin Command Center** | *Missing in Stitch* (PRD Requirement) | Designed with high-density editorial minimalism: clean tabular data for orders, fulfillment status toggle (Pending, Processing, Shipped, Delivered), and inventory quantity steppers. |

---

## 7. Database & Backend Planning (Supabase PostgreSQL)

### 7.1 Database Schema (DDL Blueprint)

```sql
-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PRODUCTS TABLE
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(150) NOT NULL,
    subtitle VARCHAR(200),
    fragrance_profile VARCHAR(150) NOT NULL, -- e.g., 'Woody | Spicy | Warm'
    personality VARCHAR(150) NOT NULL,       -- e.g., 'Dark · Bold · Addictive'
    description TEXT NOT NULL,
    creative_direction TEXT,
    positioning VARCHAR(150),                -- e.g., 'Inspired by CR7'
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. OLFACTORY NOTES TABLE (Strictly populated only for Noir Ascent & Blue Current)
CREATE TABLE product_notes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    tier VARCHAR(20) NOT NULL CHECK (tier IN ('top', 'heart', 'base', 'general')),
    note_name VARCHAR(100) NOT NULL,
    display_order INT DEFAULT 0
);

-- 4. PRODUCT VARIANTS TABLE (Bottle sizes & stock)
CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    size_ml INT NOT NULL CHECK (size_ml > 0), -- 10, 50, 100
    sku VARCHAR(50) UNIQUE NOT NULL,
    price_inr NUMERIC(10, 2) NOT NULL CHECK (price_inr >= 0),
    compare_at_price_inr NUMERIC(10, 2),
    inventory_quantity INT NOT NULL DEFAULT 0 CHECK (inventory_quantity >= 0),
    is_available BOOLEAN DEFAULT TRUE
);

-- 5. PRODUCT IMAGES TABLE
CREATE TABLE product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    alt_text VARCHAR(255) NOT NULL,
    display_order INT DEFAULT 0,
    is_primary BOOLEAN DEFAULT FALSE
);

-- 6. CUSTOMERS TABLE (Guest or registered)
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    phone VARCHAR(15) NOT NULL, -- +91XXXXXXXXXX
    email VARCHAR(255) NOT NULL,
    full_name VARCHAR(150),
    whatsapp_opt_in BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. ADDRESSES TABLE
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    address_line1 TEXT NOT NULL,
    address_line2 TEXT,
    landmark VARCHAR(150),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pincode VARCHAR(6) NOT NULL CHECK (length(pincode) = 6),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. ORDERS TABLE
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled');
CREATE TYPE payment_status AS ENUM ('unpaid', 'authorized', 'captured', 'failed', 'refunded');
CREATE TYPE payment_method AS ENUM ('razorpay', 'cod');

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(30) UNIQUE NOT NULL, -- e.g. NF-2026-0001
    customer_id UUID REFERENCES customers(id),
    shipping_address_id UUID REFERENCES addresses(id),
    status order_status DEFAULT 'pending' NOT NULL,
    payment_status payment_status DEFAULT 'unpaid' NOT NULL,
    payment_method payment_method NOT NULL,
    subtotal_inr NUMERIC(10, 2) NOT NULL,
    shipping_fee_inr NUMERIC(10, 2) DEFAULT 0.00,
    discount_inr NUMERIC(10, 2) DEFAULT 0.00,
    total_inr NUMERIC(10, 2) NOT NULL,
    razorpay_order_id VARCHAR(100) UNIQUE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. ORDER ITEMS TABLE (Archival Snapshot)
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    variant_id UUID REFERENCES product_variants(id),
    product_name VARCHAR(150) NOT NULL,
    size_ml INT NOT NULL,
    unit_price_inr NUMERIC(10, 2) NOT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    line_total_inr NUMERIC(10, 2) NOT NULL
);

-- 10. PAYMENTS AUDIT TABLE
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    razorpay_payment_id VARCHAR(100) UNIQUE,
    razorpay_order_id VARCHAR(100) NOT NULL,
    razorpay_signature VARCHAR(255),
    amount_inr NUMERIC(10, 2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'INR',
    status VARCHAR(50) NOT NULL,
    payload JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. WEBHOOK EVENTS TABLE (Idempotency log)
CREATE TABLE webhook_events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_id VARCHAR(100) UNIQUE NOT NULL,
    event_type VARCHAR(100) NOT NULL,
    payload JSONB NOT NULL,
    processed BOOLEAN DEFAULT FALSE,
    error_message TEXT,
    received_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);
```

### 7.2 Security & Integrity Policies (RLS)
- **Public Users:** `SELECT` access granted on active `products`, `product_variants`, `product_images`, and `product_notes`.
- **Checkout Operations:** Carried out exclusively via secure Next.js Server Route Handlers using the Supabase Service Role key. Public cannot write directly to `orders` or `payments`.
- **Admin Operations:** Only users with authenticated admin roles (`auth.uid()` in `admin_users` table) can perform `INSERT`, `UPDATE`, or `DELETE` on products, inventory, and order fulfillment states.

---

## 8. Payment Architecture (Razorpay Integration)

### 8.1 Transaction & Verification Flow

```
User clicks "Pay via Razorpay"
          │
          ▼
Next.js Server Action (`/api/razorpay/order`)
  ├── 1. Recalculates subtotal from DB (Never trusts client price)
  ├── 2. Checks inventory levels for selected variants
  ├── 3. Creates internal order record (status: 'pending')
  └── 4. Calls Razorpay API: `razorpay.orders.create({ amount: total * 100, currency: "INR", receipt: order_number })`
          │
          ▼
Returns `razorpay_order_id` & `amount` to Client
          │
          ▼
Client launches Razorpay Standard Checkout Modal
  ├── User completes UPI / Card / Netbanking authentication
  └── Razorpay returns: `razorpay_payment_id`, `razorpay_order_id`, `razorpay_signature`
          │
          ▼
Client posts payload to `/api/razorpay/verify`
  ├── 1. Generates expected signature:
  │      `HMAC-SHA256(razorpay_order_id + "|" + razorpay_payment_id, RAZORPAY_KEY_SECRET)`
  ├── 2. Performs timing-safe comparison with `razorpay_signature`
  ├── 3. If valid:
  │      - Atomically transitions order status to 'confirmed', payment to 'captured'
  │      - Deducts stock quantity in `product_variants`
  │      - Logs transaction in `payments` table
  └── 4. Returns confirmed order details -> redirects to `/order-confirmation/[id]`
```

### 8.2 Webhook Idempotency & Drop-Off Protection
If a customer completes payment in their bank app but closes the browser before the client redirects to `/api/razorpay/verify`, Razorpay dispatches the `payment.captured` webhook to `/api/webhooks/razorpay`:
1. Validates webhook signature using `RAZORPAY_WEBHOOK_SECRET`.
2. Checks `webhook_events` table for `event_id`. If already processed, returns `200 OK` immediately (idempotent).
3. If order is still 'pending', updates it to 'confirmed', reserves stock, and records payment.

---

## 9. Security, Reliability & Compliance Plan

1. **Zero Secret Leakage:**
   - Client bundle only exposes `NEXT_PUBLIC_RAZORPAY_KEY_ID` and `NEXT_PUBLIC_SUPABASE_URL`.
   - `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`, and `SUPABASE_SERVICE_ROLE_KEY` remain exclusively in server environment variables.
2. **Indian Localization & Validation:**
   - Phone numbers strictly validated for `+91` format with 10 valid digits.
   - PIN codes validated against 6-digit regex (`^[1-9][0-9]{5}$`).
3. **Price Manipulation Prevention:**
   - The client never passes price or total to payment processors. The server queries the database for the current unit prices of the requested variant IDs, calculates taxes and perks, and supplies the final amount to Razorpay.
4. **Rate Limiting:**
   - Checkout and payment creation endpoints protected against automated abuse using IP-based sliding-window rate limiting.

---

## 10. Risk and Gap Analysis

| Risk / Gap Identified | Severity | Impact | Mitigation Strategy |
| :--- | :--- | :--- | :--- |
| **Fragrance Notes Missing for Aura Bloom & Unchained** | **High** | UI could look incomplete if generic notes are fabricated. | **Strict Adherence to PRD:** Do NOT invent notes. The Olfactory Pyramid component will adapt gracefully: if notes are absent, it will display the verified Fragrance Profile and Personality descriptors with elegant editorial spacing. |
| **Missing Dedicated "Shop All" Screen in Stitch** | **Medium** | Could result in design inconsistency if designed from scratch. | Reuse the verified 4-column product grid component, typography, and filter aesthetics from `nf_fragrance_home`. |
| **Missing Order Confirmation Screen in Stitch** | **Medium** | Post-purchase experience could deviate from luxury branding. | Build the confirmation page strictly adhering to `DESIGN.md` tokens: warm ivory card, hairline border, charcoal typography, and archival invoice styling. |
| **Client Payment Drop-Off** | **High** | Customer pays on UPI app but closes browser before redirect. | Implement the asynchronous Razorpay webhook listener with signature verification and idempotency handling. |
| **High-Resolution Photography Bandwidth** | **Low** | Slow load times on 4G mobile networks. | Use Next.js `<Image>` component with automated WebP/AVIF compression, responsive `sizes`, and priority loading on hero banners. |

---

## 11. Complete Milestone Roadmap

```
Milestone 1: Project Setup & Architecture Configuration
      │
      ▼
Milestone 2: Design Tokens & Base UI Component Suite
      │
      ▼
Milestone 3: Homepage Implementation (Stitch 1:1)
      │
      ▼
Milestone 4: Shop All & Dynamic Product Detail Pages (PDP)
      │
      ▼
Milestone 5: Client Cart State, Drawer & Discovery Perks
      │
      ▼
Milestone 6: Unified Guest Checkout & Address Validation
      │
      ▼
Milestone 7: Supabase Database, Schema & Seed Migration
      │
      ▼
Milestone 8: Razorpay Integration, Webhooks & Verification
      │
      ▼
Milestone 9: Order Confirmation & Admin Command Center
      │
      ▼
Milestone 10: End-to-End QA, Responsiveness & Deployment
```

### Detailed Milestone Breakdown

#### Milestone 1: Project Setup & Architecture Configuration
- **Objective:** Initialize the project workspace with Next.js App Router, TypeScript, and styling infrastructure.
- **Tasks:**
  - Initialize Next.js 15 / React 19 app with TypeScript.
  - Install dependencies: `tailwindcss`, `lucide-react`, `framer-motion`, `@radix-ui/react-accordion`, `@radix-ui/react-dialog`, `zod`.
  - Configure fonts: `EB Garamond` and `Inter` via `next/font/google`.
- **Definition of Done:** Project compiles cleanly with `npm run build` and displays a basic layout using the defined typography.

#### Milestone 2: Design Tokens & Base UI Component Suite
- **Objective:** Codify the Google Stitch design system into reusable tokens and atomic components.
- **Tasks:**
  - Configure `tailwind.config.ts` with exact color hex values, spacing tokens, and 0px border-radius rule.
  - Build atomic components: Primary Button, Ghost Button, Note Chip, Input Field, Checkbox.
  - Implement base layout components: `AnnouncementBar`, `Navbar` (with responsive mobile menu), and luxury `Footer`.
- **Definition of Done:** Storybook/test page renders all buttons, badges, and layout chrome matching `DESIGN.md`.

#### Milestone 3: Homepage Implementation (Stitch 1:1)
- **Objective:** Build the complete homepage matching `nf_fragrance_home/code.html`.
- **Tasks:**
  - Hero banner with full-bleed bottle imagery, headline, and dual CTAs.
  - 4-Fragrance Signature Grid with pricing and view details buttons.
  - Alternating Editorial Showcases for Noir Ascent, Blue Current, Aura Bloom, and Unchained.
  - Brand Statement section and interactive Scent Finder pill.
- **Definition of Done:** Desktop and mobile viewports pixel-match the Stitch preview and pass visual verification.

#### Milestone 4: Shop All & Dynamic Product Detail Pages (PDP)
- **Objective:** Deliver the catalog view and reusable luxury product template.
- **Tasks:**
  - Implement `/shop` page with category filter tabs.
  - Implement `/product/[slug]` with dynamic routing for all 4 scents.
  - Build multi-slide product gallery carousel with slide counter.
  - Build size selector chips (10ml, 50ml, 100ml) with dynamic price updates.
  - Build Olfactory Pyramid (rendering notes for Noir Ascent and Blue Current; gracefully hiding for Aura Bloom and Unchained).
  - Implement accordions for shipping, discovery samples, and sillage metrics.
  - Build mobile sticky bottom purchase bar.
- **Definition of Done:** All 4 perfumes have fully accessible, responsive product pages with accurate data and zero fabricated notes.

#### Milestone 5: Client Cart State, Drawer & Discovery Perks
- **Objective:** Build an interactive shopping cart with local persistence and tier tracking.
- **Tasks:**
  - Create `CartContext` supporting item additions, size variants, quantity increment/decrement, and persistence in `localStorage`.
  - Build `CartDrawer` (slide-over panel) and standalone `/cart` route.
  - Build the dynamic "Complimentary Discovery Duo" progress tracker (₹5,000 threshold).
- **Definition of Done:** User can add products across variants, adjust quantities, see price totals update instantly, and view perk unlocks.

#### Milestone 6: Unified Guest Checkout & Address Validation
- **Objective:** Recreate `nf_fragrance_bag_checkout` for customer information and order preparation.
- **Tasks:**
  - Implement `/checkout` route.
  - Build `AddressForm` with Indian validation: +91 phone, 6-digit PIN code, state select, WhatsApp opt-in.
  - Build order summary ledger with itemized breakdown.
  - Toggle between Razorpay (prepaid) and Cash on Delivery (COD).
- **Definition of Done:** Form validates inputs accurately with inline error messages; valid submissions proceed to payment trigger.

#### Milestone 7: Supabase Database, Schema & Seed Migration
- **Objective:** Establish the persistent PostgreSQL database.
- **Tasks:**
  - Execute DDL migration script creating tables: `products`, `product_variants`, `product_notes`, `orders`, `order_items`, `payments`.
  - Seed database with the 4 signature perfumes, verified prices, sizes, and photography CDN links.
  - Configure Supabase RLS security policies.
- **Definition of Done:** Next.js server actions successfully query products and variants from the live Supabase instance.

#### Milestone 8: Razorpay Integration, Webhooks & Verification
- **Objective:** Implement secure payment authorization and settlement.
- **Tasks:**
  - Implement `/api/razorpay/order` server endpoint to create Razorpay orders.
  - Load Razorpay Standard Checkout modal on frontend.
  - Implement `/api/razorpay/verify` with HMAC-SHA256 signature verification.
  - Implement `/api/webhooks/razorpay` for asynchronous payment capture and inventory deduction.
- **Definition of Done:** Successful test transactions in Razorpay Test Mode record confirmed orders and update inventory.

#### Milestone 9: Order Confirmation & Admin Command Center
- **Objective:** Complete post-purchase flow and operational order management.
- **Tasks:**
  - Implement `/order-confirmation/[id]` with archival invoice styling and WhatsApp concierge link.
  - Implement protected `/admin` route with Supabase Auth.
  - Build admin dashboard listing incoming orders, payment status, and fulfillment toggles.
  - Build stock level adjuster for each variant.
- **Definition of Done:** Admins can log in, view order details, update shipment tracking, and adjust stock counts.

#### Milestone 10: End-to-End QA, Responsiveness & Deployment
- **Objective:** Comprehensive testing, performance tuning, and production release.
- **Tasks:**
  - Cross-device visual verification (iPhone, Android, iPad, Desktop 1080p/4K).
  - Lighthouse performance audit targeting 95+ on Performance, Accessibility, and SEO.
  - Deploy application to Vercel and link production environment variables.
- **Definition of Done:** Application is live on production URL with working SSL, operational database, and verified payments.

---

## 12. Independent Technical Review

### Review Questions & Architecture Critique

1. **Is the proposed stack appropriate for this project?**  
   *Yes.* Next.js App Router combined with Tailwind CSS and Supabase provides the exact blend of editorial typography control, image optimization, and server-side payment security required for a luxury e-commerce experience.
2. **Are there unnecessary technologies?**  
   *No.* Heavy ORMs (Prisma) and complex state managers (Redux) were intentionally eliminated. The stack uses native Next.js Server Actions, standard React Context with LocalStorage, and direct Supabase client queries.
3. **Is the architecture more complicated than necessary?**  
   *No.* It avoids microservices. It is a single modular Next.js application that handles frontend, API routes, and admin views in one unified codebase.
4. **Are there missing backend requirements?**  
   *Addressed.* Initial PRD lacked webhook idempotency specifications; this plan explicitly includes a `webhook_events` audit table to prevent double-crediting or duplicate stock deductions.
5. **Are there security vulnerabilities or overlooked edge cases?**  
   *Addressed.* The plan guarantees that client-submitted prices are never trusted. All calculations are performed server-side before Razorpay orders are instantiated. Timing-safe comparisons are enforced for HMAC signatures.
6. **Is the proposed development sequence practical?**  
   *Yes.* Building the visual shell (Homepage, Catalog, PDP, Cart) first allows immediate visual alignment with the Google Stitch designs before wiring up backend transactions and database tables.
7. **Opportunities to reduce development time without sacrificing quality:**  
   By seeding product data initially via an immutable TypeScript data file (`lib/data/products.ts`), frontend development (Milestones 2–6) can proceed rapidly and unblocked while Supabase is configured.
8. **What could cause major rework later?**  
   Inventing fragrance notes for Aura Bloom and Unchained or using generic rounded cards. Sticking rigidly to `DESIGN.md` (0px radius, ghost borders) prevents styling rework.
9. **What should be simplified before development begins?**  
   Keep customer accounts optional. A frictionless guest checkout with mobile number and email is vastly superior for Indian luxury fragrance conversions than mandatory password creation.

---

## 13. Definition of Project Completion

The project will be considered complete when:
1. All screens visually match the Google Stitch reference designs across Mobile, Tablet, and Desktop.
2. The four signature fragrances (Noir Ascent, Blue Current, Aura Bloom, Unchained) are represented with exact PRD descriptions, variants, and zero fabricated notes.
3. The shopping cart correctly manages variants, quantities, and complimentary gift tiers.
4. Indian guest checkout validates +91 phone numbers and 6-digit PIN codes.
5. Razorpay transactions successfully create, verify, and settle payments.
6. Supabase records all orders, items, and inventory deductions with RLS protection.
7. Admin dashboard allows order status tracking and inventory updates.
8. Automated production build succeeds on Vercel with zero TypeScript or linting errors.

---
*Report compiled and saved to `IMPLEMENTATION_PLAN.md`.*
