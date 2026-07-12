"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { formatMoney } from "@/lib/format";
import ProductArt from "@/components/ProductArt";

export default function CartPage() {
  const { items, totalCents, setQuantity, remove, hydrated } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        router.push("/login?next=/cart");
        return;
      }
      if (!res.ok || !data.url) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Could not reach the checkout service. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center text-ink/50" role="status">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-maroon">Your cart is empty</h1>
        <p className="mt-3 text-ink/70">
          The looms of India are waiting. Find something that feels like home.
        </p>
        <Link
          href="/shop"
          className="focus-ring mt-6 inline-block rounded-lg bg-maroon px-6 py-3 font-semibold text-cream hover:bg-maroon-deep"
        >
          Browse the collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-maroon">Your cart</h1>
      <ul className="mt-6 divide-y divide-turmeric/20 rounded-2xl border border-turmeric/25 bg-white">
        {items.map((item) => (
          <li key={item.slug} className="flex items-center gap-4 p-4">
            <Link href={`/product/${item.slug}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-lg">
              <ProductArt hue={item.imageHue} motif={item.motif} title={item.name} className="h-full w-full" />
            </Link>
            <div className="min-w-0 flex-1">
              <Link href={`/product/${item.slug}`} className="font-display font-semibold text-ink hover:text-maroon">
                {item.name}
              </Link>
              <p className="text-xs text-peacock-deep">{item.region}</p>
              <p className="mt-1 text-sm font-bold text-maroon">{formatMoney(item.priceCents)}</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="sr-only" htmlFor={`qty-${item.slug}`}>
                Quantity for {item.name}
              </label>
              <select
                id={`qty-${item.slug}`}
                value={item.quantity}
                onChange={(e) => setQuantity(item.slug, Number(e.target.value))}
                className="focus-ring rounded-lg border border-turmeric/30 px-2 py-1.5 text-sm"
              >
                {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => remove(item.slug)}
                className="focus-ring rounded p-1.5 text-ink/50 hover:text-maroon"
                aria-label={`Remove ${item.name} from cart`}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl border border-turmeric/25 bg-white p-6">
        <div className="flex items-center justify-between text-lg">
          <span className="font-semibold">Total</span>
          <span className="font-bold text-maroon">{formatMoney(totalCents)}</span>
        </div>
        <p className="mt-1 text-xs text-ink/60">
          Shipping calculated at checkout · cards, Apple Pay & Google Pay accepted
        </p>
        {error && (
          <p className="mt-3 rounded-lg bg-maroon/10 px-3 py-2 text-sm font-medium text-maroon" role="alert">
            {error}
          </p>
        )}
        <button
          type="button"
          onClick={checkout}
          disabled={submitting}
          className="focus-ring mt-4 w-full rounded-lg bg-maroon px-6 py-3 font-semibold text-cream transition hover:bg-maroon-deep disabled:opacity-60"
        >
          {submitting ? "Preparing secure checkout…" : "Checkout securely"}
        </button>
      </div>
    </div>
  );
}
