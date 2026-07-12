"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

// Empties the local cart once the order confirmation renders.
export default function ClearCart() {
  const { clear, hydrated } = useCart();
  useEffect(() => {
    if (hydrated) clear();
  }, [hydrated, clear]);
  return null;
}
