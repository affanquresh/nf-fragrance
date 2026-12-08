import React from "react";
import Image from "next/image";

interface GalleryImage {
  url: string;
  alt: string;
  caption: string;
}

interface ProductGalleryProps {
  image: GalleryImage;
  number: string;
  profile: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  image,
  number,
  profile,
}) => {
  return (
    <div className="w-full flex flex-col gap-space-md">
      {/* Main Studio Exhibition */}
      <div className="relative w-full aspect-[4/5] bg-surface-container-low overflow-hidden flex items-center justify-center p-6 sm:p-8 group">
        <div className="absolute inset-0 bg-gradient-to-tr from-surface-container-high/40 via-transparent to-surface-container-low/60 pointer-events-none" />
        <Image
          src={image.url}
          alt={image.alt}
          fill
          preload
          className="object-contain relative z-10 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          sizes="(max-width: 1024px) 100vw, 58vw"
        />

        {/* Provenance Stamp */}
        <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-0.5 pointer-events-none">
          <span className="text-label-sm tracking-[0.2em] uppercase text-on-surface-variant/80">
            No. {number} · Eau de Parfum
          </span>
          <span className="text-label-sm tracking-[0.15em] text-secondary">
            {profile}
          </span>
        </div>
      </div>
    </div>
  );
};
