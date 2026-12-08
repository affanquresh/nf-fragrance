"use client";

import React, { useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import Image from "next/image";
import { CheckCircle2, ShoppingBag, Check, ArrowRight } from "lucide-react";
import { PRODUCTS, ProductVariant } from "@/lib/data/products";
import { ProductGallery } from "@/components/product/ProductGallery";
import { OlfactoryPyramid } from "@/components/product/OlfactoryPyramid";
import { ProductAccordions } from "@/components/product/ProductAccordions";
import { formatInr } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const FAMILY_TAG: Record<string, string> = {
  woody: "Woody & Warm",
  fresh: "Fresh & Aquatic",
  floral: "Floral & Elegant",
  magnetic: "Magnetic & Edgy",
};

export default function ProductDetailPage({ params }: ProductPageProps) {
  const unwrappedParams = React.use(params);
  const product = PRODUCTS.find((p) => p.slug === unwrappedParams.slug);
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    (product?.variants.find((v) => v.sizeMl === 20) || product?.variants[0])!
  );
  const [quantity, setQuantity] = useState(1);
  const [addedToast, setAddedToast] = useState(false);

  if (!product) {
    notFound();
  }

  const relatedFragrances = PRODUCTS.filter((p) => p.slug !== product.slug);

  const handleAddToCart = (openDrawer = true) => {
    addItem(product, selectedVariant, quantity, { openDrawer });
    setAddedToast(true);
    window.setTimeout(() => setAddedToast(false), 2500);
  };

  const handleBuyNow = () => {
    addItem(product, selectedVariant, quantity, { openDrawer: false });
    router.push("/checkout");
  };

  return (
    <main className="flex-1">
      {/* Breadcrumbs */}
      <section className="max-w-[1440px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-space-sm">
        <nav className="flex items-center gap-2 text-label-md tracking-[0.16em] uppercase text-on-surface-variant">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span className="text-outline-variant">/</span>
          <Link href="/shop" className="hover:text-primary transition-colors">
            The Collection
          </Link>
          <span className="text-outline-variant">/</span>
          <span className="text-primary font-medium">
            {product.name} {product.category}
          </span>
        </nav>
      </section>

      {/* Product Showcase */}
      <section className="max-w-[1440px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-md pb-space-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-space-md">
            <ProductGallery
              image={product.galleryImages[0]}
              number={product.number}
              profile={product.fragranceProfile}
            />
          </div>

          {/* Narrative & Purchase Controls */}
          <div className="lg:col-span-5 flex flex-col pt-2 lg:pl-4">
            {/* Eyebrow */}
            <div className="flex items-center justify-between pb-3 gap-4">
              <p className="text-label-md tracking-[0.25em] text-secondary uppercase font-semibold">
                Haute Parfumerie · Signature {product.number}
              </p>
              <span className="text-label-sm tracking-[0.16em] uppercase text-outline shrink-0">
                Atelier Archive
              </span>
            </div>

            {/* Title */}
            <h1 className="text-display-md-mobile md:text-display-md text-primary tracking-tight font-normal leading-none mb-3 font-serif">
              {product.name}
            </h1>

            {/* Concentration & Family */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
              <span className="text-label-md tracking-[0.18em] uppercase text-on-surface">
                {product.category}
              </span>
              <span className="text-outline-variant">·</span>
              <span className="text-body-md italic text-on-surface-variant">
                {product.fragranceProfile}
              </span>
            </div>

            {/* Personality Badges */}
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <div className="bg-surface-container px-3 py-1.5 flex items-center">
                <span className="text-label-sm tracking-[0.15em] uppercase text-on-surface">
                  {product.personalityString}
                </span>
              </div>
              {product.positioning && (
                <div className="bg-surface-container-high px-3 py-1.5 flex items-center">
                  <span className="text-label-sm tracking-[0.14em] uppercase text-secondary font-medium">
                    {product.positioning}
                  </span>
                </div>
              )}
            </div>

            {/* Price Banner */}
            <div className="bg-surface-container-low p-4 mb-6 flex items-baseline justify-between gap-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-headline-lg text-primary font-serif font-normal">
                  {formatInr(selectedVariant.priceInr)}
                </span>
                <span className="text-label-sm uppercase tracking-[0.15em] text-on-surface-variant">
                  Inclusive of all taxes
                </span>
              </div>
              <span className="text-label-sm text-secondary font-medium tracking-wider shrink-0">
                In Stock
              </span>
            </div>

            {/* Size Selection */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <label className="text-label-md uppercase tracking-[0.18em] text-on-surface">
                  Select Volume
                </label>
                <span className="text-label-sm text-outline tracking-wider">
                  {selectedVariant.label}
                </span>
              </div>
              <div
                aria-label="Bottle size"
                className="grid grid-cols-2 gap-3"
                role="radiogroup"
              >
                {product.variants.map((v) => {
                  const selected = selectedVariant.sizeMl === v.sizeMl;
                  return (
                    <button
                      key={v.sizeMl}
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setSelectedVariant(v)}
                      className={`relative p-4 text-left transition-all duration-200 ${
                        selected
                          ? "bg-surface-container text-on-surface"
                          : "bg-surface-container-low text-on-surface hover:bg-surface-container"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-label-lg uppercase tracking-wider font-semibold">
                          {v.sizeMl}ml
                        </span>
                        <CheckCircle2
                          className={`w-[18px] h-[18px] ${
                            selected ? "text-primary" : "text-transparent"
                          }`}
                        />
                      </div>
                      <p className="text-headline-sm text-primary font-serif font-normal">
                        {formatInr(v.priceInr)}
                      </p>
                      <span className="text-label-sm text-on-surface-variant mt-1 block">
                        {v.sizeMl === 20 ? "Pocket Flacon" : "Collector Decanter"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Bag */}
            <div className="space-y-3 mb-8">
              <div className="flex gap-3">
                <div className="flex items-center bg-surface-container-low px-2 py-1 w-32 justify-between">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-10 flex items-center justify-center text-on-surface hover:text-secondary transition-colors"
                  >
                    −
                  </button>
                  <span className="text-label-md tracking-widest text-primary font-semibold">
                    {quantity}
                  </span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="w-8 h-10 flex items-center justify-center text-on-surface hover:text-secondary transition-colors"
                  >
                    +
                  </button>
                </div>
                <button
                  onClick={() => handleAddToCart(true)}
                  className="flex-1 bg-primary text-on-primary py-4 px-6 text-center text-label-md uppercase tracking-[0.2em] transition-all hover:bg-secondary active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
                  <span>
                    Add to Bag ·{" "}
                    {formatInr(selectedVariant.priceInr * quantity)}
                  </span>
                </button>
              </div>
              <button
                onClick={handleBuyNow}
                className="w-full bg-surface-container-high text-primary py-4 px-6 text-center text-label-md uppercase tracking-[0.2em] transition-all hover:bg-surface-variant active:scale-[0.99]"
              >
                Buy It Now
              </button>
            </div>

            {/* Toast */}
            {addedToast && (
              <div className="mb-6 p-3 bg-secondary-container text-primary flex items-center gap-2 border border-outline-variant">
                <Check className="w-4 h-4 text-secondary" />
                <span className="text-body-sm">
                  {quantity}x {product.name} ({selectedVariant.sizeMl}ml) added to
                  your bag.
                </span>
              </div>
            )}

            {/* Olfactive Pyramid */}
            <div className="mb-6">
              <OlfactoryPyramid
                pyramidNotes={product.pyramidNotes}
                fragranceProfile={product.fragranceProfile}
              />
            </div>

            {/* Accordions */}
            <ProductAccordions product={product} />
          </div>
        </div>
      </section>

      {/* Related Fragrances */}
      <section className="max-w-[1440px] mx-auto w-full px-margin md:px-margin-tablet lg:px-margin-desktop pt-space-lg pb-space-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg gap-4">
          <div>
            <p className="text-label-md tracking-[0.25em] text-secondary uppercase font-semibold mb-2">
              Curated Harmonies
            </p>
            <h2 className="text-headline-lg text-primary font-serif font-normal">
              Complete Your Olfactive Wardrobe
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-label-md tracking-[0.18em] uppercase text-primary hover:text-secondary transition-colors flex items-center gap-2"
          >
            <span>Explore All Editions</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-desktop">
          {relatedFragrances.map((rel) => (
            <div
              key={rel.id}
              className="group flex flex-col bg-surface-container-low transition-all duration-300 hover:bg-surface-container"
            >
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-lowest relative flex items-center justify-center p-6">
                <Image
                  src={rel.heroImage}
                  alt={`${rel.name} Eau de Parfum`}
                  fill
                  className="object-contain transition-transform duration-700 ease-out group-hover:scale-105 p-6"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-surface/90 backdrop-blur-sm px-2.5 py-1 text-label-sm tracking-[0.14em] uppercase text-primary">
                    {FAMILY_TAG[rel.family]}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-baseline justify-between mb-1 gap-3">
                    <h3 className="text-headline-sm text-primary group-hover:text-secondary transition-colors font-serif font-normal">
                      {rel.name}
                    </h3>
                    <span className="text-label-lg font-medium text-primary shrink-0">
                      {formatInr(rel.defaultPriceInr)}
                    </span>
                  </div>
                  <p className="text-label-sm tracking-[0.15em] text-outline uppercase mb-3">
                    {rel.category} · 20ml / 50ml
                  </p>
                  <p className="text-body-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                    {rel.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 bg-surface-container/60 -mx-6 -mb-6 p-6 flex items-center justify-between">
                  <Link
                    href={`/product/${rel.slug}`}
                    className="text-label-md tracking-[0.16em] uppercase text-primary hover:text-secondary transition-colors flex items-center gap-1 font-semibold"
                  >
                    <span>View Fragrance</span>
                    <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                  </Link>
                  <span className="text-label-sm text-on-surface-variant">
                    Signature {rel.number}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sticky Mobile Purchase Bar */}
      <div className="lg:hidden sticky bottom-0 z-30 bg-surface/95 backdrop-blur-md border-t border-outline-variant p-3 flex items-center justify-between gap-3 shadow-lg">
        <div>
          <span className="text-label-sm uppercase tracking-wider text-secondary block">
            {product.name} ({selectedVariant.sizeMl}ml)
          </span>
          <span className="text-headline-sm text-primary font-serif font-normal">
            {formatInr(selectedVariant.priceInr)}
          </span>
        </div>
        <button
          onClick={() => handleAddToCart(true)}
          className="py-2.5 px-6 bg-primary text-on-primary text-label-md uppercase tracking-[0.16em] font-medium hover:bg-secondary transition-colors"
        >
          Add to Bag
        </button>
      </div>
    </main>
  );
}
