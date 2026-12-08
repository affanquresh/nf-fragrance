"use client";

import React, { useMemo, useState } from "react";
import { X, CheckCircle2 } from "lucide-react";
import { PRODUCTS, Product, ProductFamily } from "@/lib/data/products";
import { ShopProductCard } from "@/components/shop/ShopProductCard";
import { useCart } from "@/context/CartContext";
import { formatInr, cn } from "@/lib/utils";

type FilterKey = "all" | ProductFamily;
type SortKey = "curated" | "low-to-high" | "high-to-low";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Fragrances (4)" },
  { key: "woody", label: "Woody & Warm" },
  { key: "fresh", label: "Fresh & Aquatic" },
  { key: "floral", label: "Floral & Elegant" },
  { key: "magnetic", label: "Magnetic & Edgy" },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: "curated", label: "Curated Order" },
  { key: "low-to-high", label: "Price: Low to High" },
  { key: "high-to-low", label: "Price: High to Low" },
];

export default function ShopAllPage() {
  const { addItem } = useCart();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [sort, setSort] = useState<SortKey>("curated");

  const [quickAddProduct, setQuickAddProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<number>(20);
  const [toast, setToast] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter(
      (p) => activeFilter === "all" || p.family === activeFilter
    );
    if (sort === "low-to-high") {
      return [...list].sort(
        (a, b) => a.defaultPriceInr - b.defaultPriceInr
      );
    }
    if (sort === "high-to-low") {
      return [...list].sort(
        (a, b) => b.defaultPriceInr - a.defaultPriceInr
      );
    }
    return list;
  }, [activeFilter, sort]);

  const openQuickAdd = (product: Product) => {
    setQuickAddProduct(product);
    setSelectedSize(20);
  };

  const confirmBagAddition = () => {
    if (!quickAddProduct) return;
    const variant =
      quickAddProduct.variants.find((v) => v.sizeMl === selectedSize) ||
      quickAddProduct.variants[0];
    addItem(quickAddProduct, variant, 1, { openDrawer: false });
    setToast(`${quickAddProduct.name} (${variant.sizeMl}ml) added to bag`);
    setQuickAddProduct(null);
    window.setTimeout(() => setToast(null), 3500);
  };

  return (
    <main className="flex-1">
      {/* Context Ribbon */}
      <div className="w-full bg-surface-container-low py-2.5 px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-on-surface-variant text-label-sm uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <span>Permanent Collection · Signature Eau de Parfum</span>
          </div>
          <div className="flex items-center gap-4">
            <span>20ml · 50ml Options</span>
          </div>
        </div>
      </div>

      {/* Editorial Collection Header */}
      <section className="w-full pt-10 md:pt-16 pb-12 px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="max-w-[1440px] mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-secondary text-label-md uppercase tracking-[0.28em]">
            <span>Archive · Edition 01</span>
          </div>
          <h1 className="text-[40px] md:text-display-lg leading-tight uppercase tracking-wider text-on-surface font-serif font-normal">
            The Collection
          </h1>
          <p className="max-w-2xl mx-auto text-body-lg text-on-surface-variant leading-relaxed font-light">
            Explore our four signature olfactive portraits, formulated as Eau de Parfum
            in 20ml and 50ml formats.
          </p>
        </div>
      </section>

      {/* Filter & Sort Utility Bar */}
      <section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop pb-8">
        <div className="max-w-[1440px] mx-auto bg-surface-container-lowest p-3 md:p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={cn(
                  "whitespace-nowrap px-4 py-2 text-label-md uppercase tracking-[0.12em] transition-all duration-200",
                  activeFilter === f.key
                    ? "bg-primary text-on-primary"
                    : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-4">
            <span className="text-label-sm uppercase tracking-[0.16em] text-on-surface-variant hidden sm:inline-block">
              Showing {filteredProducts.length} Master Edition
              {filteredProducts.length === 1 ? "" : "s"}
            </span>
            <div className="relative inline-flex items-center bg-surface-container px-3 py-1.5">
              <label
                className="text-label-sm tracking-[0.1em] text-on-surface-variant uppercase mr-2"
                htmlFor="sort-select"
              >
                Sort:
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="bg-transparent text-label-md tracking-wider uppercase text-on-surface focus:outline-none cursor-pointer pr-4 appearance-none"
              >
                {SORTS.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop py-4">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {filteredProducts.map((product) => (
            <ShopProductCard
              key={product.id}
              product={product}
              onQuickAdd={openQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* Size Clarity Section */}
      <section className="w-full px-margin md:px-margin-tablet lg:px-margin-desktop mt-12 mb-4">
        <div className="max-w-[1440px] mx-auto bg-surface-container-low p-8 md:p-12 relative overflow-hidden shadow-sm">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-secondary text-label-sm uppercase tracking-[0.24em]">
                <span>The NF Discovery Guide</span>
              </div>
              <h3 className="text-headline-lg text-on-surface font-serif font-normal">
                Unsure where to begin?
              </h3>
              <p className="text-body-lg text-on-surface-variant leading-relaxed max-w-2xl font-light">
                Each fragrance is available in a 20ml discovery size (₹300) and a 50ml
                full flacon (₹700). We encourage beginning with the pocket discovery
                edition before committing to the full presentation flacon.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-end">
              <div className="bg-surface-container-lowest p-4 flex items-center justify-between">
                <div>
                  <span className="text-label-md uppercase tracking-wider block text-on-surface">
                    20ml Pocket Flacon
                  </span>
                  <span className="text-body-sm text-on-surface-variant">
                    Purse or pocket size for daily exploration
                  </span>
                </div>
                <span className="text-label-lg font-semibold text-secondary">
                  ₹300
                </span>
              </div>
              <div className="bg-surface-container-lowest p-4 flex items-center justify-between">
                <div>
                  <span className="text-label-md uppercase tracking-wider block text-on-surface">
                    50ml Collector Decanter
                  </span>
                  <span className="text-body-sm text-on-surface-variant">
                    The full presentation size
                  </span>
                </div>
                <span className="text-label-lg font-semibold text-secondary">
                  ₹700
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Bag Selection Modal */}
      {quickAddProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm"
          onClick={() => setQuickAddProduct(null)}
        >
          <div
            className="bg-surface-container-lowest max-w-md w-full p-6 md:p-8 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setQuickAddProduct(null)}
              aria-label="Close"
              className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface p-1"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>

            <div className="space-y-2 mb-6 pr-8">
              <span className="text-label-sm uppercase tracking-[0.2em] text-secondary">
                Select Specification
              </span>
              <h4 className="text-headline-lg text-on-surface font-serif font-normal">
                {quickAddProduct.name}
              </h4>
              <p className="text-body-sm text-on-surface-variant">
                {quickAddProduct.category} · Ready for dispatch
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {quickAddProduct.variants.map((v) => (
                <label
                  key={v.sizeMl}
                  className="flex items-center justify-between p-4 bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="flacon-size"
                      checked={selectedSize === v.sizeMl}
                      onChange={() => setSelectedSize(v.sizeMl)}
                      className="accent-primary w-4 h-4 cursor-pointer"
                    />
                    <div>
                      <span className="text-label-md tracking-wider uppercase block text-on-surface">
                        {v.label}
                      </span>
                      <span className="text-body-sm text-on-surface-variant">
                        {v.sizeMl === 20
                          ? "Convenient purse or pocket size"
                          : "The full presentation size"}
                      </span>
                    </div>
                  </div>
                  <span className="text-label-lg font-medium text-on-surface">
                    {formatInr(v.priceInr)}
                  </span>
                </label>
              ))}
            </div>

            <div className="space-y-3">
              <button
                onClick={confirmBagAddition}
                className="w-full py-4 bg-primary hover:bg-secondary text-on-primary text-label-md uppercase tracking-[0.2em] transition-colors duration-200"
              >
                Add to Shopping Bag
              </button>
              <p className="text-center text-label-sm text-on-surface-variant uppercase tracking-wider">
                Secure packaging · Dispatched across India
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-primary text-on-primary px-6 py-3.5 shadow-lg flex items-center gap-3">
          <CheckCircle2 className="w-[18px] h-[18px] text-gold" />
          <span className="text-label-md uppercase tracking-wider">{toast}</span>
        </div>
      )}
    </main>
  );
}
