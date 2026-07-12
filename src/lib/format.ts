export function formatMoney(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export const CATEGORIES = [
  { slug: "saree", label: "Sarees" },
  { slug: "kurta", label: "Kurtas" },
  { slug: "lehenga", label: "Lehengas" },
  { slug: "dupatta", label: "Dupattas" },
  { slug: "fabric", label: "Fabrics by the Yard" },
] as const;

export function categoryLabel(slug: string): string {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}
