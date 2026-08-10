import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SET_TYPES, setTypeLabel } from "@/lib/format";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Complete Indian outfit sets — garment, matching bangles and earrings, sold together. Filter by occasion, region, material, craft technique and price.",
};

type Search = { [key: string]: string | string[] | undefined };

function first(v: string | string[] | undefined): string {
  return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const sp = await searchParams;
  const q = first(sp.q).slice(0, 100);
  const setType = first(sp.setType);
  const state = first(sp.state);
  const material = first(sp.material);
  const technique = first(sp.technique);
  const maxPriceRaw = Number.parseInt(first(sp.maxPrice), 10);
  const maxPrice = Number.isFinite(maxPriceRaw) && maxPriceRaw > 0 ? maxPriceRaw : undefined;

  // Material, technique and region now live on the pieces, so those filters ask
  // whether *any* piece in the set matches — a set counts as Odisha-sourced if
  // only its earrings were made there.
  const where: Prisma.ProductWhereInput = {};
  if (setType) where.setType = setType;
  if (maxPrice) where.priceCents = { lte: maxPrice * 100 };

  const piece: Prisma.SetPieceWhereInput = {};
  if (material) piece.material = material;
  if (technique) piece.technique = technique;
  if (state) piece.source = { state };
  if (Object.keys(piece).length > 0) where.pieces = { some: piece };
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { description: { contains: q } },
      { region: { contains: q } },
      { pieces: { some: { name: { contains: q } } } },
      { pieces: { some: { technique: { contains: q } } } },
    ];
  }

  const [products, allPieces, states] = await Promise.all([
    prisma.product.findMany({
      where,
      orderBy: { name: "asc" },
      include: { source: true, pieces: { select: { id: true, kind: true } } },
    }),
    prisma.setPiece.findMany({ select: { material: true, technique: true } }),
    prisma.source.findMany({ select: { state: true }, distinct: ["state"], orderBy: { state: "asc" } }),
  ]);

  const materials = [...new Set(allPieces.map((p) => p.material))].sort();
  const techniques = [...new Set(allPieces.map((p) => p.technique))].sort();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-maroon">
        {setType ? `${setTypeLabel(setType)} sets` : "All sets"}
      </h1>
      <p className="mt-1 text-sm text-ink/70">
        Every set arrives complete — outfit, matching bangles and earrings — and every piece names
        the workshop that made it.
      </p>

      {/* Filters — plain GET form, works without JavaScript */}
      <form
        method="get"
        action="/shop"
        className="mt-6 grid grid-cols-2 gap-3 rounded-xl border border-turmeric/25 bg-white p-4 sm:grid-cols-3 lg:grid-cols-6"
        aria-label="Filter products"
      >
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search…"
          className="focus-ring col-span-2 rounded-lg border border-turmeric/30 px-3 py-2 text-sm sm:col-span-3 lg:col-span-2"
          aria-label="Search products"
        />
        <select name="setType" defaultValue={setType} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Occasion">
          <option value="">All occasions</option>
          {SET_TYPES.map((t) => (
            <option key={t.slug} value={t.slug}>{t.label}</option>
          ))}
        </select>
        <select name="state" defaultValue={state} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Region">
          <option value="">All regions</option>
          {states.map((s) => (
            <option key={s.state} value={s.state}>{s.state}</option>
          ))}
        </select>
        <select name="material" defaultValue={material} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Material">
          <option value="">All materials</option>
          {materials.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <select name="technique" defaultValue={technique} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Craft technique">
          <option value="">All techniques</option>
          {techniques.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
        <div className="col-span-2 flex gap-2 sm:col-span-3 lg:col-span-6">
          <select name="maxPrice" defaultValue={maxPrice ? String(maxPrice) : ""} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Maximum price">
            <option value="">Any price</option>
            <option value="200">Under $200</option>
            <option value="300">Under $300</option>
            <option value="450">Under $450</option>
            <option value="700">Under $700</option>
          </select>
          <button type="submit" className="focus-ring rounded-lg bg-maroon px-5 py-2 text-sm font-semibold text-cream hover:bg-maroon-deep">
            Apply filters
          </button>
          <a href="/shop" className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-peacock hover:underline">
            Clear
          </a>
        </div>
      </form>

      <p className="mt-6 text-sm text-ink/60" role="status">
        {products.length} {products.length === 1 ? "set" : "sets"} found
      </p>

      {products.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-turmeric/40 bg-sand p-10 text-center">
          <p className="font-display text-xl text-maroon">No sets match those filters.</p>
          <p className="mt-2 text-sm text-ink/70">
            Try clearing a filter or two — new shipments arrive from India regularly.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
