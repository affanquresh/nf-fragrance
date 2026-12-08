import React from "react";
import { HeroBanner } from "@/components/home/HeroBanner";
import { SignatureGrid } from "@/components/home/SignatureGrid";
import { EditorialShowcase } from "@/components/home/EditorialShowcase";
import { BrandStatement } from "@/components/home/BrandStatement";

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroBanner />
      <SignatureGrid />
      <EditorialShowcase />
      <BrandStatement />
    </main>
  );
}
