"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";

export default function CartBadge() {
  const { count, hydrated } = useCart();
  return (
    <Link
      href="/cart"
      className="focus-ring relative inline-flex items-center gap-1.5 rounded-full bg-marigold px-4 py-2 text-sm font-semibold text-maroon-deep transition hover:brightness-105"
      aria-label={`Cart, ${count} items`}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <circle cx="9" cy="21" r="1.5" />
        <circle cx="18" cy="21" r="1.5" />
        <path d="M2.5 3h3l2.5 12.5h10.5L21 7H7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Cart
      {hydrated && count > 0 && (
        <span className="ml-0.5 rounded-full bg-maroon px-1.5 py-0.5 text-xs font-bold text-cream">
          {count}
        </span>
      )}
    </Link>
  );
}
