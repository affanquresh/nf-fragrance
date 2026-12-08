import React from "react";
import Link from "next/link";
import Image from "next/image";

const COLLECTION_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop All", href: "/shop" },
  { label: "About Us", href: "/#philosophy" },
  { label: "Contact", href: "/#correspondence" },
];

const CARE_LINKS = [
  { label: "Privacy Policy", href: null },
  { label: "Terms & Conditions", href: null },
  { label: "Shipping & Returns", href: null },
  { label: "Shopping Bag", href: "/cart" },
];

const CORRESPONDENCE = ["Instagram", "WhatsApp Concierge", "concierge@nffragrance.com"];

export const Footer: React.FC = () => {
  return (
    <footer
      id="correspondence"
      className="w-full bg-surface-container-low border-t border-outline-variant/40 mt-space-2xl"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop py-space-xl">
        <div className="pb-8 mb-12 border-b border-outline-variant/30 text-center">
          <p className="text-headline-sm italic text-secondary">
            Signature Eau de Parfum in 20ml &amp; 50ml · Shipped across India
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop">
          {/* Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <span className="relative h-7 w-7 block">
                <Image
                  src="/images/logo.svg"
                  alt="NF FRAGRANCE"
                  fill
                  className="object-contain"
                  sizes="28px"
                />
              </span>
              <span className="font-serif text-[15px] uppercase tracking-[0.22em] font-medium text-primary">
                NF Fragrance
              </span>
            </div>
            <p className="text-body-sm text-on-surface-variant leading-relaxed">
              An artisanal fragrance house dedicated to the quiet discipline of olfactory
              composition, rare extractions, and bespoke Indian sensibilities.
            </p>
          </div>

          {/* Collections */}
          <div className="space-y-3">
            <h3 className="text-label-md uppercase tracking-[0.16em] text-on-surface">
              Collections
            </h3>
            <ul className="space-y-2 text-body-sm">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-on-surface-variant hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Concierge & Terms */}
          <div className="space-y-3">
            <h3 className="text-label-md uppercase tracking-[0.16em] text-on-surface">
              Concierge &amp; Terms
            </h3>
            <ul className="space-y-2 text-body-sm">
              {CARE_LINKS.map((item) =>
                item.href ? (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-on-surface-variant hover:text-secondary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.label} className="text-on-surface-variant">
                    {item.label}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Correspondence */}
          <div className="space-y-3">
            <h3 className="text-label-md uppercase tracking-[0.16em] text-on-surface">
              Correspondence
            </h3>
            <ul className="space-y-2 text-body-sm text-on-surface-variant">
              {CORRESPONDENCE.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 mt-12 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between text-on-surface-variant text-label-sm tracking-[0.08em] gap-4">
          <p>© NF FRAGRANCE. All rights reserved.</p>
          <p className="text-outline">Modern luxury perfumery · Eau de Parfum</p>
        </div>
      </div>
    </footer>
  );
};
