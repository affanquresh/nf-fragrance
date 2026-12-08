export interface OlfactoryNoteTier {
  top?: string[];
  heart?: string[];
  base?: string[];
}

export interface ProductVariant {
  sizeMl: number;
  label: string;
  priceInr: number;
  isAvailable: boolean;
}

export type ProductFamily = "woody" | "fresh" | "floral" | "magnetic";

export interface Product {
  id: string;
  slug: string;
  number: string; // '01', '02', '03', '04'
  name: string;
  category: string;
  fragranceProfile: string;
  family: ProductFamily;
  personalityString: string;
  description: string;
  positioning?: string;

  // Shop-card accent badge (approved design copy)
  shopBadge?: string;

  // Fallback line when no confirmed notes exist (approved design copy)
  characterLine?: string;

  // Editorial line used on the homepage (approved design copy)
  sensoryCharacter?: string;

  // Confirmed olfactory notes only — never invented.
  // Aura Bloom and Unchained have no confirmed notes.
  notes?: string[];
  pyramidNotes?: OlfactoryNoteTier;

  // Approved local photography (Stitch-approved, 1200×896)
  heroImage: string;
  galleryImages: {
    url: string;
    alt: string;
    caption: string;
  }[];
  showcaseImage: string;

  // Catalog pricing: 20ml ₹300 · 50ml ₹700 (all four fragrances)
  defaultPriceInr: number;
  variants: ProductVariant[];
}

const SIZES = [
  { sizeMl: 20, label: "20ml Pocket Flacon", priceInr: 300, isAvailable: true },
  { sizeMl: 50, label: "50ml Collector Decanter", priceInr: 700, isAvailable: true },
];

export const PRODUCTS: Product[] = [
  {
    id: "prod_noir_ascent",
    slug: "noir-ascent",
    number: "01",
    name: "NOIR ASCENT",
    category: "Eau de Parfum",
    fragranceProfile: "Woody · Spicy · Warm",
    family: "woody",
    personalityString: "Dark · Bold · Addictive",
    description:
      "A bold and sophisticated fragrance created for a confident, unforgettable presence.",
    positioning: "Inspired by CR7",
    shopBadge: "Signature",
    notes: ["Lavender", "Cardamom", "Artemisia"],
    pyramidNotes: {
      top: ["Lavender"],
      heart: ["Cardamom"],
      base: ["Artemisia"],
    },
    heroImage: "/images/Noir Ascent Elixir Still Life.png",
    galleryImages: [
      {
        url: "/images/Noir Ascent Elixir Still Life.png",
        alt: "Noir Ascent Eau de Parfum bottle set on an artisanal travertine stone pedestal bathed in soft natural morning sunlight",
        caption: "Specimen 01 / Noir Ascent",
      },
    ],
    showcaseImage: "/images/Noir Ascent Elixir Still Life.png",
    defaultPriceInr: 300,
    variants: SIZES,
  },
  {
    id: "prod_blue_current",
    slug: "blue-current",
    number: "02",
    name: "BLUE CURRENT",
    category: "Eau de Parfum",
    fragranceProfile: "Fresh · Aquatic · Aromatic",
    family: "fresh",
    personalityString: "Crisp · Fresh · Energizing",
    description:
      "A refreshing and effortless fragrance that captures energy, clarity and confidence.",
    shopBadge: "Aquatic",
    notes: ["Mint", "Sea Breeze", "Clean Woods"],
    pyramidNotes: {
      top: ["Mint"],
      heart: ["Sea Breeze"],
      base: ["Clean Woods"],
    },
    heroImage: "/images/Blue Current Elixir by the Pool.png",
    galleryImages: [
      {
        url: "/images/Blue Current Elixir by the Pool.png",
        alt: "Blue Current Eau de Parfum flacon on a honed limestone pedestal beside water caustic reflections",
        caption: "Specimen 02 / Blue Current",
      },
    ],
    showcaseImage: "/images/Blue Current Elixir by the Pool.png",
    defaultPriceInr: 300,
    variants: SIZES,
  },
  {
    id: "prod_aura_bloom",
    slug: "aura-bloom",
    number: "03",
    name: "AURA BLOOM",
    category: "Eau de Parfum",
    fragranceProfile: "Elegant · Floral",
    family: "floral",
    personalityString: "Elegant · Refined · Graceful",
    description:
      "An elegant fragrance that expresses refinement, grace and understated sophistication.",
    // No confirmed notes for Aura Bloom — never invent them
    characterLine: "Atmospheric Botanical Harmony",
    sensoryCharacter:
      "Whispered elegance, designed to merge effortlessly with skin warmth.",
    heroImage: "/images/Aura Bloom Perfume Still Life.png",
    galleryImages: [
      {
        url: "/images/Aura Bloom Perfume Still Life.png",
        alt: "Aura Bloom Eau de Parfum flacon surrounded by soft linen and warm sunlight",
        caption: "Specimen 03 / Aura Bloom",
      },
    ],
    showcaseImage: "/images/Aura Bloom Perfume Still Life.png",
    defaultPriceInr: 300,
    variants: SIZES,
  },
  {
    id: "prod_unchained",
    slug: "unchained",
    number: "04",
    name: "UNCHAINED",
    category: "Eau de Parfum",
    fragranceProfile: "Edgy · Magnetic",
    family: "magnetic",
    personalityString: "Edgy · Magnetic · Unconventional",
    description:
      "A distinctive fragrance for an individual personality that refuses to follow convention.",
    // No confirmed notes for Unchained — never invent them
    shopBadge: "Avant-Garde",
    characterLine: "Linear Sensual Tension",
    sensoryCharacter:
      "An enigmatic signature balancing bold magnetism and structured dissonance.",
    heroImage: "/images/unchained_v2.png",
    galleryImages: [
      {
        url: "/images/unchained_v2.png",
        alt: "Unchained Eau de Parfum flacon resting on an angular architectural stone block in morning sunlight",
        caption: "Specimen 04 / Unchained",
      },
    ],
    showcaseImage: "/images/unchained_v2.png",
    defaultPriceInr: 300,
    variants: SIZES,
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);
