export function formatMoney(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

// Dhruva sells complete sets, never single pieces, so the catalogue is browsed
// by the occasion a set is for rather than by garment type.
export const SET_TYPES = [
  { slug: "bridal", label: "Bridal" },
  { slug: "festive", label: "Festive" },
  { slug: "ceremony", label: "Ceremony" },
  { slug: "everyday", label: "Everyday" },
] as const;

export function setTypeLabel(slug: string): string {
  return SET_TYPES.find((t) => t.slug === slug)?.label ?? slug;
}

export const PIECE_KINDS = {
  outfit: "Outfit",
  dupatta: "Dupatta",
  bangles: "Bangles",
  earrings: "Earrings",
} as const;

export function pieceKindLabel(kind: string): string {
  return PIECE_KINDS[kind as keyof typeof PIECE_KINDS] ?? kind;
}
