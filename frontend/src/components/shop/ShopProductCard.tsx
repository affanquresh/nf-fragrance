"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Product } from "@/lib/data/products";
import { formatInr } from "@/lib/utils";

interface ShopProductCardProps {
  product: Product;
  onQuickAdd: (product: Product) => void;
}

export const ShopProductCard: React.FC<ShopProductCardProps> = ({
  product,
  onQuickAdd,
}) => {
  return (
    <article className="group flex flex-col bg-surface-container-lowest p-5 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Visual Presentation */}
      <div className="relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden flex items-center justify-center">
        <Image
          src={product.heroImage}
          alt={`${product.name} Eau de Parfum bottle`}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-sm px-2.5 py-1">
          <span className="text-label-sm tracking-[0.18em] uppercase text-on-surface font-semibold">
            No. {product.number}
          </span>
        </div>
        {product.shopBadge && (
          <div
            className={`absolute top-3 right-3 px-2 py-0.5 text-label-sm tracking-[0.2em] uppercase ${
              product.shopBadge === "Signature"
                ? "bg-primary text-on-primary"
                : "bg-surface-container-high text-on-surface"
            }`}
          >
            {product.shopBadge}
          </div>
        )}
      </div>

      {/* Meta & Typography */}
      <div className="flex flex-col flex-1 pt-5">
        <div className="flex items-center justify-between text-secondary text-label-sm tracking-[0.16em] uppercase gap-2">
          <span className="truncate">{product.fragranceProfile}</span>
          <span className="text-on-surface-variant shrink-0">20ml · 50ml</span>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h2 className="text-headline-md text-on-surface mt-2 group-hover:text-secondary transition-colors tracking-wide font-serif">
            {product.name}
          </h2>
        </Link>

        <p className="text-[15px] italic text-on-surface-variant/90 mt-1 font-serif leading-snug">
          &ldquo;{product.personalityString}&rdquo;
        </p>

        {/* Note chips (or character line — never invented notes) */}
        <div className="mt-4 pt-3 flex flex-wrap gap-1.5 min-h-[38px] items-center">
          {product.notes && product.notes.length > 0 ? (
            product.notes.map((note) => (
              <span
                key={note}
                className="px-2.5 py-1 bg-surface-container text-on-surface text-body-sm tracking-wide"
              >
                {note}
              </span>
            ))
          ) : (
            <span className="text-label-sm tracking-wider uppercase text-on-surface-variant">
              {product.characterLine}
            </span>
          )}
        </div>

        {/* Bottom Action Anchor */}
        <div className="mt-auto pt-6 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <span className="text-label-sm tracking-[0.14em] uppercase text-on-surface-variant">
              {product.category}
            </span>
            <span className="text-label-lg tracking-wider text-on-surface font-semibold">
              From {formatInr(product.defaultPriceInr)}
            </span>
          </div>
          <button
            onClick={() => onQuickAdd(product)}
            className="w-full py-3.5 bg-primary hover:bg-secondary text-on-primary text-label-md uppercase tracking-[0.18em] transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <span>Select Size &amp; Bag</span>
            <ArrowRight className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </article>
  );
};
