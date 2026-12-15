"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Product } from "@/lib/data/products";

interface ProductAccordionsProps {
  product: Product;
}

export const ProductAccordions: React.FC<ProductAccordionsProps> = ({ product }) => {
  const [openSection, setOpenSection] = useState<string | null>("description");

  const toggle = (section: string) => {
    setOpenSection((prev) => (prev === section ? null : section));
  };

  const sections: { id: string; title: string; content: React.ReactNode }[] = [
    {
      id: "description",
      title: "Fragrance Description",
      content: product.description,
    },
    ...(product.notes && product.notes.length > 0
      ? [
          {
            id: "notes",
            title: "Olfactive Formulation",
            content: (
              <div className="space-y-2 pt-1">
                {[
                  { tier: "Head Accord", note: product.notes[0] },
                  { tier: "Core Accord", note: product.notes[1] },
                  { tier: "Base Accord", note: product.notes[2] },
                ]
                  .filter((row) => row.note)
                  .map((row) => (
                    <div
                      key={row.tier}
                      className="flex justify-between py-1 bg-surface-container px-3 gap-4"
                    >
                      <span className="text-label-md uppercase tracking-wider text-on-surface">
                        {row.tier}
                      </span>
                      <span className="text-body-sm text-primary font-medium text-right">
                        {row.note}
                      </span>
                    </div>
                  ))}
              </div>
            ),
          },
        ]
      : []),
    {
      id: "delivery",
      title: "Delivery & Shipping",
      content:
        "Orders are dispatched across India from our atelier in secure packaging. Delivery timelines and shipping charges are confirmed at checkout.",
    },
    {
      id: "atelier",
      title: "The Atelier Standard",
      content:
        "Each flacon is filled, capped and sealed at our atelier before dispatch. Every order is packed to protect the fragrance in transit.",
    },
  ];

  return (
    <div className="space-y-2">
      {sections.map((sec) => {
        const isOpen = openSection === sec.id;
        return (
          <div key={sec.id} className="bg-surface-container-low transition-all">
            <button
              onClick={() => toggle(sec.id)}
              aria-expanded={isOpen}
              className="w-full p-4 flex items-center justify-between text-left text-headline-sm text-primary font-serif font-medium"
            >
              <span>{sec.title}</span>
              {isOpen ? (
                <Minus className="w-4 h-4 text-secondary stroke-[1.5]" />
              ) : (
                <Plus className="w-4 h-4 text-secondary stroke-[1.5]" />
              )}
            </button>
            {isOpen && (
              <div className="px-4 pb-4 text-body-md text-on-surface-variant leading-relaxed">
                {sec.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
