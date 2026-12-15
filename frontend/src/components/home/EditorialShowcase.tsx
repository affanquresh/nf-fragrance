import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data/products";
import { ArrowRight } from "lucide-react";

const EDITORIAL_META = [
  {
    label: "Archival Formula",
    plate: "Plate 01 // Extraction Archive",
    plateDetail: "Alabaster Light Study",
  },
  {
    label: "Aquatic Discipline",
    plate: "Plate 02 // Aquatic Balance",
    plateDetail: "Honed Plinth Reflection",
  },
  {
    label: "Floral Architecture",
    plate: "Plate 03 // Botanical Harmony",
    plateDetail: "Ceramic Plinth Study",
  },
  {
    label: "Defiant Silhouettes",
    plate: "Plate 04 // Geometric Tension",
    plateDetail: "Architectural Stone Horizon",
  },
];

export const EditorialShowcase: React.FC = () => {
  return (
    <section className="w-full py-space-2xl space-y-space-2xl">
      {PRODUCTS.map((product, idx) => {
        const meta = EDITORIAL_META[idx];
        const imageLeft = idx % 2 === 0;

        const imageBlock = (
          <div className={imageLeft ? "lg:col-span-7" : "lg:col-span-7 order-1 lg:order-2"}>
            <div className="relative bg-surface-container-low p-3 sm:p-6 border border-outline-variant/30">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={product.showcaseImage}
                  alt={`${product.name} detailed studio composition`}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
              <div className="pt-3 flex justify-between text-label-sm text-on-surface-variant uppercase tracking-widest gap-4">
                <span>{meta.plate}</span>
                <span className="text-right">{meta.plateDetail}</span>
              </div>
            </div>
          </div>
        );

        const textBlock = (
          <div
            className={`lg:col-span-5 flex flex-col justify-center space-y-5 ${
              imageLeft ? "" : "order-2 lg:order-1"
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-headline-md text-secondary font-serif">
                {product.number}
              </span>
              <span className="w-6 h-[1px] bg-outline-variant" />
              <span className="text-label-md uppercase tracking-[0.2em] text-on-surface-variant">
                {meta.label}
              </span>
            </div>

            <h2 className="text-display-md-mobile md:text-display-md text-on-surface uppercase font-normal tracking-wide font-serif">
              {product.name}
            </h2>

            <div className="inline-flex items-center gap-2">
              <span className="px-2.5 py-1 bg-surface-container border border-outline-variant/40 text-label-sm uppercase tracking-wider text-secondary">
                {product.fragranceProfile}
              </span>
            </div>

            <p className="text-body-lg text-on-surface leading-relaxed">
              {product.description}
            </p>

            {product.notes && product.notes.length > 0 ? (
              <div className="p-5 bg-surface-container-low border border-outline-variant/30 space-y-3">
                <span className="text-label-sm uppercase tracking-[0.16em] text-on-surface-variant block">
                  Olfactive Notes
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.notes.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1.5 bg-surface border border-outline-variant/50 text-body-sm text-on-surface"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="p-5 bg-surface-container-low border border-outline-variant/30 space-y-2">
                <span className="text-label-sm uppercase tracking-[0.16em] text-on-surface-variant block">
                  Sensory Character
                </span>
                <p className="text-body-md text-on-surface italic">
                  &ldquo;{product.sensoryCharacter}&rdquo;
                </p>
              </div>
            )}

            <div className="pt-3">
              <Link
                href={`/product/${product.slug}`}
                className="inline-flex items-center gap-4 px-8 py-3.5 bg-primary text-on-primary text-label-md uppercase tracking-[0.2em] hover:bg-secondary transition-colors duration-300"
              >
                <span>Explore Fragrance</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>
          </div>
        );

        return (
          <React.Fragment key={product.id}>
            <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop items-center">
                {imageLeft ? (
                  <>
                    {imageBlock}
                    {textBlock}
                  </>
                ) : (
                  <>
                    {textBlock}
                    {imageBlock}
                  </>
                )}
              </div>
            </div>

            {idx < PRODUCTS.length - 1 && (
              <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
                <div className="w-full h-[1px] bg-outline-variant/30" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </section>
  );
};
