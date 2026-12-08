"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Menu, X, User } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { AnnouncementBar } from "./AnnouncementBar";

const NAV_LINKS = [
  { label: "Home", href: "/", match: (p: string) => p === "/" },
  { label: "Shop All", href: "/shop", match: (p: string) => p.startsWith("/shop") || p.startsWith("/product") },
  { label: "About Us", href: "/#philosophy", match: () => false },
  { label: "Contact", href: "/#correspondence", match: () => false },
];

export const Navbar: React.FC = () => {
  const { totalItems, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/95 backdrop-blur-md">
      <AnnouncementBar />

      <div className="h-20 max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop flex items-center justify-between border-b border-outline-variant/30">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <span className="relative h-8 w-8 block">
            <Image
              src="/images/logo.svg"
              alt="NF FRAGRANCE"
              fill
              className="object-contain"
              sizes="32px"
            />
          </span>
          <span className="font-serif text-[17px] md:text-[19px] uppercase tracking-[0.22em] font-medium text-primary leading-none">
            NF Fragrance
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`text-label-md uppercase tracking-[0.15em] transition-colors pb-1 border-b ${
                  active
                    ? "text-primary font-medium border-secondary"
                    : "text-on-surface-variant border-transparent hover:text-secondary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Utilities */}
        <div className="flex items-center gap-4 md:gap-6 shrink-0">
          <span className="hidden sm:inline-block text-label-sm tracking-[0.12em] text-on-surface-variant uppercase">
            INR (₹)
          </span>

          <button
            onClick={toggleCart}
            aria-label="View shopping bag"
            className="relative flex items-center text-on-surface hover:text-secondary transition-colors p-1"
          >
            <ShoppingBag className="w-[22px] h-[22px] stroke-[1.5]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-on-primary leading-none">
                {totalItems}
              </span>
            )}
          </button>

          <div className="hidden md:flex w-8 h-8 rounded-full bg-primary items-center justify-center">
            <User className="w-4 h-4 text-on-primary stroke-[1.5]" />
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center text-on-surface"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-outline-variant/30 px-margin py-5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const active = link.match(pathname);
            return (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-label-md uppercase tracking-[0.18em] py-3 border-b border-outline-variant/30 ${
                  active ? "text-primary font-medium" : "text-on-surface-variant"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              toggleCart();
            }}
            className="text-label-md uppercase tracking-[0.18em] py-3 text-left text-on-surface-variant"
          >
            Shopping Bag ({totalItems})
          </button>
        </div>
      )}
    </header>
  );
};
