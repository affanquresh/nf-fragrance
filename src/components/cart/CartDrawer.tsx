"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatInr } from "@/lib/utils";

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, subtotalInr } =
    useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-primary/40 backdrop-blur-sm"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full sm:w-md max-w-full flex">
        <div className="w-full bg-surface border-l border-outline-variant flex flex-col">
          {/* Header */}
          <div className="px-5 py-4 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-4 h-4 text-primary stroke-[1.5]" />
              <span className="text-label-md uppercase tracking-[0.16em] text-primary font-medium">
                Your Shopping Bag
              </span>
            </div>
            <button
              onClick={closeCart}
              aria-label="Close shopping bag"
              className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-5 divide-y divide-outline-variant">
            {items.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <p className="text-headline-sm text-on-surface-variant font-normal">
                  Your bag is currently empty
                </p>
                <Link
                  href="/shop"
                  onClick={closeCart}
                  className="inline-block py-3 px-8 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] hover:bg-secondary transition-colors"
                >
                  Explore Our Signature Collection
                </Link>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="py-5 flex gap-4">
                  <div className="relative w-20 aspect-[4/5] bg-surface-container flex-shrink-0 overflow-hidden">
                    <Image
                      src={item.product.heroImage}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-label-sm uppercase tracking-[0.2em] text-secondary block">
                          {item.product.name}
                        </span>
                        <span className="text-body-sm text-on-surface-variant block mt-1">
                          {item.variant.label}
                        </span>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-on-surface-variant hover:text-error transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-3">
                      <div className="inline-flex items-center border border-outline-variant bg-surface">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                        >
                          −
                        </button>
                        <span className="w-7 text-center text-label-md text-primary font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <span className="text-headline-sm text-primary font-normal">
                        {formatInr(item.variant.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Summary */}
          {items.length > 0 && (
            <div className="px-5 py-5 bg-surface-container-low border-t border-outline-variant space-y-4">
              <div className="space-y-2 text-body-md">
                <div className="flex justify-between text-on-surface">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatInr(subtotalInr)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-on-surface">Shipping</span>
                    <span className="block text-label-sm text-secondary tracking-widest mt-0.5">
                      AT CHECKOUT
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-outline-variant flex justify-between items-baseline">
                <span className="text-label-md uppercase tracking-wider text-primary font-medium">
                  Total
                </span>
                <span className="text-headline-md text-primary font-normal">
                  {formatInr(subtotalInr)}
                </span>
              </div>

              <div className="space-y-2">
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="w-full py-3.5 bg-primary text-on-primary text-label-md uppercase tracking-[0.25em] text-center hover:bg-secondary transition-colors flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.5]" />
                </Link>
                <button
                  onClick={closeCart}
                  className="w-full py-2 text-center text-label-md text-on-surface-variant hover:text-secondary uppercase tracking-[0.16em] transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
