"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data/products";
import { formatInr } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  return (
    <div className="flex flex-col bg-surface border border-outline-variant/40 hover:border-secondary transition-colors duration-300 p-5 group">
      <Link
        href={`/product/${product.slug}`}
        className="relative aspect-square w-full bg-surface-container overflow-hidden mb-6 block"
      >
        <Image
          src={product.heroImage}
          alt={`${product.name} bottle on stone plinth in natural lighting`}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <span className="absolute top-3 left-3 bg-surface/90 text-label-sm uppercase tracking-widest px-2 py-0.5 text-on-surface">
          {product.number}
        </span>
      </Link>

      <div className="flex flex-col flex-grow text-center">
        <p className="text-label-sm uppercase tracking-[0.16em] text-secondary mb-1">
          {product.fragranceProfile}
        </p>
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-headline-md text-on-surface mb-2 font-normal font-serif hover:text-secondary transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-body-sm text-on-surface-variant leading-relaxed mb-4">
          {product.description}
        </p>

        <div className="my-auto py-3 border-y border-outline-variant/30 space-y-1.5 text-left">
          {product.notes && product.notes.length > 0 ? (
            <div className="flex justify-between items-baseline text-body-sm gap-2">
              <span className="text-on-surface-variant text-label-sm uppercase tracking-wider shrink-0">
                Notes
              </span>
              <span className="text-on-surface font-medium text-right">
                {product.notes.join(" · ")}
              </span>
            </div>
          ) : (
            <div className="flex justify-between items-baseline text-body-sm gap-2">
              <span className="text-on-surface-variant text-label-sm uppercase tracking-wider shrink-0">
                Character
              </span>
              <span className="text-on-surface font-medium text-right italic">
                {product.characterLine}
              </span>
            </div>
          )}
          <div className="flex justify-between items-baseline text-body-sm gap-2">
            <span className="text-on-surface-variant text-label-sm uppercase tracking-wider shrink-0">
              Aura
            </span>
            <span className="text-on-surface font-medium text-right">
              {product.personalityString}
            </span>
          </div>
          {product.positioning && (
            <div className="flex justify-between items-baseline text-body-sm gap-2">
              <span className="text-on-surface-variant text-label-sm uppercase tracking-wider shrink-0">
                Note
              </span>
              <span className="text-secondary italic text-right">
                {product.positioning}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-2 flex items-center justify-between">
          <span className="text-label-md tracking-wider uppercase text-on-surface font-semibold">
            From {formatInr(product.defaultPriceInr)}
          </span>
          <span className="text-label-sm tracking-widest text-on-surface-variant uppercase">
            20ml · 50ml
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-5">
          <Link
            href={`/product/${product.slug}`}
            className="py-2.5 text-center border border-outline-variant/60 text-label-sm tracking-[0.15em] uppercase text-on-surface hover:bg-surface-container transition-colors"
          >
            View Details
          </Link>
          <button
            onClick={() =>
              addItem(
                product,
                product.variants.find((v) => v.sizeMl === 20) || product.variants[0]
              )
            }
            className="py-2.5 text-center bg-primary text-label-sm tracking-[0.15em] uppercase text-on-primary hover:bg-secondary transition-colors"
          >
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};
