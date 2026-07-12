import type { Metadata } from "next";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { CATEGORIES, categoryLabel } from "@/lib/format";
import ProductCard from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Browse authentic Indian sarees, kurtas, lehengas, dupattas, and handloom fabrics — filter by region, fabric, craft technique, and price.",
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
  const category = first(sp.category);
  const state = first(sp.state);
  const fabric = first(sp.fabric);
  const technique = first(sp.technique);
  const maxPriceRaw = Number.parseInt(first(sp.maxPrice), 10);
  const maxPrice = Number.isFinite(maxPriceRaw) && maxPriceRaw > 0 ? maxPriceRaw : undefined;

  const where: Prisma.ProductWhereInput = {};
  if (category) where.category = category;
  if (fabric) where.fabric = fabric;
  if (technique) where.technique = technique;
  if (state) where.source = { state };
  if (maxPrice) where.priceCents = { lte: maxPrice * 100 };
  if (q) {
    where.OR = [
      { name: { contains: q } },
      { description: { contains: q } },
      { region: { contains: q } },
      { technique: { contains: q } },
    ];
  }

  const [products, allProducts, states] = await Promise.all([
    prisma.product.findMany({ where, orderBy: { name: "asc" }, include: { source: true } }),
    prisma.product.findMany({ select: { fabric: true, technique: true } }),
    prisma.source.findMany({ select: { state: true }, distinct: ["state"], orderBy: { state: "asc" } }),
  ]);

  const fabrics = [...new Set(allProducts.map((p) => p.fabric))].sort();
  const techniques = [...new Set(allProducts.map((p) => p.technique))].sort();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-maroon">
        {category ? categoryLabel(category) : "All pieces"}
      </h1>
      <p className="mt-1 text-sm text-ink/70">
        Every piece tells you exactly where in India it was made.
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
        <select name="category" defaultValue={category} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Category">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.slug}>{c.label}</option>
          ))}
        </select>
        <select name="state" defaultValue={state} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Region">
          <option value="">All regions</option>
          {states.map((s) => (
            <option key={s.state} value={s.state}>{s.state}</option>
          ))}
        </select>
        <select name="fabric" defaultValue={fabric} className="focus-ring rounded-lg border border-turmeric/30 px-2 py-2 text-sm" aria-label="Fabric">
          <option value="">All fabrics</option>
          {fabrics.map((f) => (
            <option key={f} value={f}>{f}</option>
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
            <option value="50">Under $50</option>
            <option value="100">Under $100</option>
            <option value="250">Under $250</option>
            <option value="400">Under $400</option>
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
        {products.length} {products.length === 1 ? "piece" : "pieces"} found
      </p>

      {products.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-turmeric/40 bg-sand p-10 text-center">
          <p className="font-display text-xl text-maroon">No pieces match those filters.</p>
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
