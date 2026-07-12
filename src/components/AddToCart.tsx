"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";

type Props = {
  product: {
    slug: string;
    name: string;
    priceCents: number;
    imageHue: number;
    motif: string;
    region: string;
    inStock: number;
  };
};

export default function AddToCart({ product }: Props) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (product.inStock <= 0) {
    return (
      <p className="rounded-lg bg-sand px-4 py-3 text-sm font-medium text-ink/70">
        Currently out of stock — the next shipment is on its way from India.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 text-sm font-medium">
        Qty
        <select
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="focus-ring rounded-lg border border-turmeric/30 bg-white px-3 py-2.5"
          aria-label="Quantity"
        >
          {Array.from({ length: Math.min(10, product.inStock) }, (_, i) => i + 1).map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        onClick={() => {
          add(
            {
              slug: product.slug,
              name: product.name,
              priceCents: product.priceCents,
              imageHue: product.imageHue,
              motif: product.motif,
              region: product.region,
            },
            quantity,
          );
          setAdded(true);
          setTimeout(() => setAdded(false), 1800);
        }}
        className="focus-ring rounded-lg bg-maroon px-6 py-2.5 font-semibold text-cream transition hover:bg-maroon-deep"
      >
        {added ? "Added ✓" : "Add to cart"}
      </button>
    </div>
  );
}
