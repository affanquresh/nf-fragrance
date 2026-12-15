import React from "react";
import { OlfactoryNoteTier } from "@/lib/data/products";

interface OlfactoryPyramidProps {
  pyramidNotes?: OlfactoryNoteTier;
  fragranceProfile: string;
}

export const OlfactoryPyramid: React.FC<OlfactoryPyramidProps> = ({
  pyramidNotes,
  fragranceProfile,
}) => {
  // Aura Bloom and Unchained have no confirmed notes — never fabricate them
  if (!pyramidNotes || (!pyramidNotes.top && !pyramidNotes.heart && !pyramidNotes.base)) {
    return (
      <div className="p-6 bg-surface-container-low space-y-3">
        <span className="text-label-md uppercase tracking-[0.2em] text-primary block">
          Olfactory Profile
        </span>
        <p className="text-headline-sm text-primary font-serif font-normal">
          {fragranceProfile}
        </p>
        <p className="text-body-md text-on-surface-variant leading-relaxed">
          The full formulation of this composition is a guarded atelier accord.
        </p>
      </div>
    );
  }

  const tiers: { label: string; notes?: string[]; accent: boolean }[] = [
    { label: "Top Note", notes: pyramidNotes.top, accent: false },
    { label: "Heart Note", notes: pyramidNotes.heart, accent: true },
    { label: "Base Note", notes: pyramidNotes.base, accent: false },
  ];

  return (
    <div className="bg-surface-container-low p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-label-md uppercase tracking-[0.2em] text-primary">
          The Olfactive Pyramid
        </span>
        <span className="text-label-sm text-secondary uppercase tracking-widest">
          Trifold Harmonization
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {tiers.map((tier) => (
          <div
            key={tier.label}
            className="bg-surface-container-lowest p-3 flex flex-col justify-between"
          >
            <span
              className={`text-label-sm uppercase tracking-[0.15em] ${
                tier.accent ? "text-secondary" : "text-outline"
              }`}
            >
              {tier.label}
            </span>
            <span className="text-headline-sm text-primary mt-1 font-serif font-normal leading-tight">
              {tier.notes?.join(", ")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
