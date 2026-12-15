import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data/products";

export const HeroBanner: React.FC = () => {
  const noir = PRODUCTS.find((p) => p.slug === "noir-ascent") || PRODUCTS[0];

  return (
    <section className="relative w-full bg-surface-container overflow-hidden">
      {/* 4/5 Aspect Ratio container with max-height per Stitch specification */}
      <div className="relative w-full aspect-[4/5] md:aspect-[16/9] max-h-[640px]">
        {/* Cinematic Main Flacon on Travertine */}
        <Image
          src={noir.heroImage}
          alt="Noir Ascent Flacon on Travertine"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Ambient Luxury Dark Vignette Gradient matching Stitch */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent" />

        {/* Editorial Text Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12 flex flex-col items-center text-center text-white z-10">
          <span className="font-sans text-[10px] md:text-xs tracking-[0.25em] text-secondary-fixed uppercase mb-2">
            Haute Parfumerie · Batch 04
          </span>

          <h1 className="font-serif text-3xl md:text-6xl font-normal tracking-tight text-white mb-2 max-w-2xl leading-tight">
            SCENT THAT DEFINES YOU.
          </h1>

          <p className="font-sans text-xs md:text-sm text-surface-container-highest max-w-xs md:max-w-md mx-auto mb-6 font-light tracking-wide leading-relaxed">
            Discover fragrances crafted to leave a lasting impression.
          </p>

          {/* Action CTAs per Stitch */}
          <div className="w-full flex flex-col sm:flex-row gap-2.5 max-w-xs sm:max-w-md justify-center">
            <a
              href="#signature-collection"
              className="py-3.5 px-6 bg-surface-container-lowest text-primary text-center font-sans text-xs uppercase tracking-[0.18em] font-medium hover:bg-secondary-fixed transition-colors shadow-sm"
            >
              EXPLORE COLLECTION
            </a>
            <Link
              href="/product/noir-ascent"
              className="py-3 px-6 bg-surface/10 backdrop-blur-md text-white border border-white/20 text-center font-sans text-xs uppercase tracking-[0.18em] hover:bg-surface/20 transition-colors"
            >
              DISCOVER YOUR SIGNATURE SCENT
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
