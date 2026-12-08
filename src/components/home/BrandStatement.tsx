import React from "react";
import Link from "next/link";

const PILLARS = [
  {
    title: "20ml & 50ml",
    body: "A pocket discovery size and a full presentation flacon for every fragrance.",
  },
  {
    title: "Eau de Parfum",
    body: "A signature concentration shared by all four compositions.",
  },
  {
    title: "Shipping across India",
    body: "Every order is packed at our atelier and dispatched nationwide.",
  },
];

export const BrandStatement: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="w-full py-space-2xl bg-surface-container-low border-t border-outline-variant/40"
    >
      <div className="max-w-[1440px] mx-auto px-margin md:px-margin-tablet lg:px-margin-desktop">
        <div className="max-w-3xl mx-auto text-center space-y-space-md py-space-lg">
          <div className="flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-gold" />
            <span className="text-label-sm uppercase tracking-[0.25em] text-secondary">
              The NF Philosophy
            </span>
            <span className="w-8 h-[1px] bg-gold" />
          </div>

          <h2 className="text-display-md-mobile md:text-display-md text-on-surface uppercase font-normal tracking-wide font-serif">
            More than a fragrance.
            <br />
            A personality.
          </h2>

          <p className="text-body-lg text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
            At NF FRAGRANCE, every scent represents a different side of you. From bold
            and intense to fresh and effortless, discover the fragrance that speaks your
            language.
          </p>

          <div className="pt-6">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center px-10 py-4 bg-primary text-on-primary text-label-md uppercase tracking-[0.25em] rounded-none hover:bg-secondary transition-colors duration-300"
            >
              Find Your Scent
            </Link>
          </div>

          {/* Supporting Pillars */}
          <div className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left border-t border-outline-variant/30 mt-12">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="space-y-1">
                <p className="text-label-sm uppercase tracking-wider text-on-surface font-medium">
                  {pillar.title}
                </p>
                <p className="text-body-sm text-on-surface-variant">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
