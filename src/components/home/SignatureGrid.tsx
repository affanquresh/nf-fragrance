import React from "react";
import { PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "./ProductCard";

export const SignatureGrid: React.FC = () => {
  return (
    <section
      id="signature-collection"
      className="w-full py-space-2xl bg-surface-container-low border-y border-outline-variant/30"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-space-xl space-y-3">
          <span className="text-label-sm uppercase tracking-[0.25em] text-secondary">
            The Archival Edit
          </span>
          <h2 className="text-display-md-mobile md:text-display-md text-on-surface uppercase tracking-wider font-normal font-serif">
            The Signature Collection
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Four fragrances. Four expressions of personality.
          </p>
        </div>

        {/* 4-Column Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-desktop">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
