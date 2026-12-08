"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/lib/data/products";
import { formatInr } from "@/lib/utils";
import { ShieldCheck, Truck, PackageCheck, ArrowRight, Plus, Minus } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotalInr, addItem } = useCart();

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const cartProductIds = new Set(items.map((item) => item.product.id));
  const recommendations = PRODUCTS.filter((p) => !cartProductIds.has(p.id)).slice(0, 3);

  return (
    <main className="flex-1 max-w-[1440px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
      {/* Editorial Page Header */}
      <header className="mb-space-xl text-center md:text-left">
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="w-1.5 h-1.5 bg-secondary rounded-full" />
          <span className="text-label-sm uppercase tracking-[0.25em] text-on-surface-variant">
            Private Archive · Selection
          </span>
        </div>
        <h1 className="text-display-lg-mobile md:text-display-lg uppercase tracking-wider text-on-surface font-serif font-normal">
          Your Shopping Bag
        </h1>
        <p className="text-body-md text-secondary mt-2">
          {items.length === 0
            ? "Your signature selection is currently unoccupied"
            : `${itemCount} Item${itemCount === 1 ? "" : "s"} in your signature selection`}
          {" · "}Shipping across India
        </p>
      </header>

      {items.length === 0 ? (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-24 text-center max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-6 text-outline">
            <PackageCheck className="w-7 h-7 stroke-[1.5]" />
          </div>
          <h2 className="text-headline-lg uppercase text-on-surface tracking-wider font-serif font-normal">
            Your bag is currently empty
          </h2>
          <p className="text-body-md text-on-surface-variant mt-3 leading-relaxed">
            You have not yet initiated your sensory journey. Explore our curated flacons
            of four signature compositions.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block px-10 py-4 bg-primary text-on-primary text-label-md uppercase tracking-[0.25em] hover:bg-secondary transition-all"
          >
            Explore Our Signature Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          {/* Cart Items Stream */}
          <section
            aria-label="Bag items"
            className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6"
          >
            {/* Column Metadata */}
            <div className="hidden sm:grid grid-cols-12 pb-3 border-b border-surface-variant text-on-surface-variant text-label-md uppercase tracking-[0.14em]">
              <div className="col-span-6">Olfactive Formulation</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-3 text-right">Valuation</div>
            </div>

            {items.map((item) => (
              <article
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-6 py-6 border-b border-surface-variant items-center"
              >
                {/* Product Info */}
                <div className="sm:col-span-6 flex gap-5">
                  <div className="w-24 h-32 sm:w-28 sm:h-36 bg-surface-container flex-shrink-0 relative overflow-hidden">
                    <Image
                      src={item.product.heroImage}
                      alt={item.product.name}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      sizes="112px"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <span className="text-label-sm uppercase tracking-[0.2em] text-secondary">
                        {item.product.name}
                      </span>
                      <h3 className="text-headline-sm text-on-surface tracking-wide mt-0.5 font-serif font-normal">
                        {item.product.category}
                      </h3>
                      <p className="text-body-sm text-on-surface-variant mt-1">
                        Profile: {item.product.fragranceProfile}
                      </p>
                      <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 bg-surface-container text-on-surface text-label-sm tracking-widest uppercase">
                        {item.variant.label}
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-left text-label-sm text-outline hover:text-error transition-colors uppercase tracking-[0.15em] underline underline-offset-4 mt-3 sm:mt-0"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                {/* Quantity */}
                <div className="sm:col-span-3 flex sm:justify-center items-center">
                  <div className="inline-flex items-center border border-outline-variant bg-surface">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <Minus className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                    <span className="w-10 text-center text-label-md font-semibold text-on-surface">
                      {item.quantity}
                    </span>
                    <button
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[1.5]" />
                    </button>
                  </div>
                </div>

                {/* Valuation */}
                <div className="sm:col-span-3 flex sm:flex-col justify-between sm:items-end items-center gap-2">
                  <span className="sm:hidden text-label-sm uppercase tracking-wider text-on-surface-variant">
                    Item Total
                  </span>
                  <div className="text-right">
                    <p className="text-headline-sm text-on-surface font-serif font-normal">
                      {formatInr(item.variant.priceInr * item.quantity)}
                    </p>
                    <p className="text-label-sm text-on-surface-variant">
                      {formatInr(item.variant.priceInr)} / unit
                    </p>
                  </div>
                </div>
              </article>
            ))}

            {/* Atelier Note */}
            <div className="mt-4 p-6 bg-surface-container-low flex items-start gap-4 border-l-2 border-secondary">
              <PackageCheck className="w-6 h-6 text-secondary flex-shrink-0 stroke-[1.5]" />
              <div>
                <h4 className="text-headline-sm text-on-surface font-serif font-medium">
                  Packed at our atelier
                </h4>
                <p className="text-body-sm text-on-surface-variant mt-1 leading-relaxed">
                  Every flacon is filled, sealed and packed by hand before it leaves us,
                  ready for its journey across India.
                </p>
              </div>
            </div>
          </section>

          {/* Order Summary */}
          <aside aria-label="Order summary" className="lg:col-span-5 xl:col-span-4">
            <div className="bg-surface-container-low border border-surface-variant p-8 sticky top-32">
              <div className="flex items-center justify-between pb-4 border-b border-surface-variant">
                <h2 className="text-headline-md tracking-wide text-on-surface uppercase font-serif font-normal">
                  Order Summary
                </h2>
                <ShieldCheck className="w-5 h-5 text-secondary stroke-[1.5]" />
              </div>

              <div className="py-6 space-y-4 text-body-md border-b border-surface-variant">
                <div className="flex justify-between items-center text-on-surface">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatInr(subtotalInr)}</span>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-on-surface">Shipping</span>
                    <span className="block text-label-sm text-secondary tracking-widest mt-0.5">
                      AT CHECKOUT
                    </span>
                  </div>
                  <span className="text-label-sm uppercase tracking-wider text-secondary">
                    Across India
                  </span>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>Estimated Taxes</span>
                  <span className="text-label-sm uppercase tracking-wider">
                    Inclusive of GST
                  </span>
                </div>
              </div>

              <div className="py-6 flex justify-between items-baseline">
                <div>
                  <span className="text-headline-sm text-on-surface uppercase tracking-wider font-serif font-medium">
                    Total
                  </span>
                  <span className="block text-label-sm text-on-surface-variant tracking-wider">
                    INR (Indian Rupee)
                  </span>
                </div>
                <span className="text-headline-lg font-normal text-on-surface font-serif">
                  {formatInr(subtotalInr)}
                </span>
              </div>

              <div className="space-y-4">
                <Link
                  href="/checkout"
                  className="w-full py-4 px-6 bg-primary text-on-primary text-label-md uppercase tracking-[0.25em] text-center transition-all duration-300 hover:bg-secondary flex items-center justify-center gap-3 active:scale-[0.99]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-[18px] h-[18px] stroke-[1.5]" />
                </Link>
                <Link
                  href="/shop"
                  className="w-full py-2 block text-center text-label-md text-on-surface-variant hover:text-secondary uppercase tracking-[0.16em] transition-colors"
                >
                  ← Continue Shopping
                </Link>
              </div>

              {/* Trust Seals */}
              <div className="mt-8 pt-6 border-t border-surface-variant space-y-3">
                <div className="flex items-center gap-3 text-on-surface-variant text-label-sm tracking-wider">
                  <ShieldCheck className="w-[18px] h-[18px] text-secondary stroke-[1.5]" />
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant text-label-sm tracking-wider">
                  <Truck className="w-[18px] h-[18px] text-secondary stroke-[1.5]" />
                  <span>Shipping across India</span>
                </div>
                <div className="flex items-center gap-3 text-on-surface-variant text-label-sm tracking-wider">
                  <PackageCheck className="w-[18px] h-[18px] text-secondary stroke-[1.5]" />
                  <span>Packed at our atelier</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="mt-space-2xl pt-space-xl border-t border-surface-variant">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-label-sm uppercase tracking-[0.25em] text-secondary">
                Harmonious Pairings
              </span>
              <h2 className="text-display-md-mobile md:text-display-md text-on-surface tracking-tight mt-1 font-serif font-normal">
                Complete the Ritual
              </h2>
            </div>
            <Link
              href="/shop"
              className="mt-4 md:mt-0 text-label-md uppercase tracking-[0.16em] text-on-surface-variant hover:text-secondary inline-flex items-center gap-1 transition-colors"
            >
              View All Fragrances <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendations.map((rel) => (
              <article
                key={rel.id}
                className="group bg-surface-container-lowest border border-surface-variant flex flex-col justify-between p-6 transition-colors hover:border-secondary"
              >
                <div>
                  <div className="w-full aspect-[4/5] bg-surface-container relative overflow-hidden mb-5">
                    <Image
                      src={rel.heroImage}
                      alt={`${rel.name} Eau de Parfum`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <span className="text-label-sm uppercase tracking-[0.2em] text-secondary">
                    {rel.fragranceProfile}
                  </span>
                  <h3 className="text-headline-sm text-on-surface mt-1 font-serif font-normal">
                    {rel.name}
                  </h3>
                  <p className="text-body-sm text-on-surface-variant mt-1">
                    {rel.category} · 20ml / 50ml
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-surface-variant flex items-center justify-between">
                  <span className="text-headline-sm text-on-surface font-serif font-normal">
                    {formatInr(rel.defaultPriceInr)}
                  </span>
                  <button
                    onClick={() =>
                      addItem(
                        rel,
                        rel.variants.find((v) => v.sizeMl === 20) || rel.variants[0],
                        1,
                        { openDrawer: false }
                      )
                    }
                    className="text-label-sm uppercase tracking-[0.18em] text-on-surface hover:text-secondary underline underline-offset-4 transition-colors"
                  >
                    Add to Bag
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
