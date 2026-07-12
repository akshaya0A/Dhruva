import Link from "next/link";
import type { Product } from "@prisma/client";
import { formatMoney, categoryLabel } from "@/lib/format";
import ProductArt from "./ProductArt";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="focus-ring group overflow-hidden rounded-xl border border-turmeric/20 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden">
        <ProductArt
          hue={product.imageHue}
          motif={product.motif}
          title={product.name}
          className="h-full w-full transition duration-300 group-hover:scale-105"
        />
        <span className="absolute top-2 left-2 rounded-full bg-maroon px-2.5 py-1 text-[11px] font-semibold text-cream">
          {categoryLabel(product.category)}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-display line-clamp-2 text-base font-semibold text-ink group-hover:text-maroon">
          {product.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-xs text-peacock-deep">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2C8 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
          </svg>
          {product.region}
        </p>
        <p className="mt-2 text-lg font-bold text-maroon">{formatMoney(product.priceCents)}</p>
      </div>
    </Link>
  );
}
