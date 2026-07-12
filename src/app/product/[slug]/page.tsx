import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatMoney, categoryLabel } from "@/lib/format";
import ProductArt from "@/components/ProductArt";
import IndiaMap from "@/components/IndiaMap";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import {
  JourneySteps,
  CostBar,
  type JourneyStep,
  type CostBreakdown,
} from "@/components/Transparency";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({ where: { slug } });
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: `${product.description} Sourced from ${product.region}.`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { source: true },
  });
  if (!product) notFound();

  const journey = JSON.parse(product.journey) as JourneyStep[];
  const breakdown = JSON.parse(product.costBreakdown) as CostBreakdown;
  const related = await prisma.product.findMany({
    where: { sourceId: product.sourceId, id: { not: product.id } },
    take: 3,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
        <Link href="/shop" className="hover:text-maroon">Shop</Link>
        {" / "}
        <Link href={`/shop?category=${product.category}`} className="hover:text-maroon">
          {categoryLabel(product.category)}
        </Link>
        {" / "}
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-turmeric/25 shadow-sm">
          <ProductArt
            hue={product.imageHue}
            motif={product.motif}
            title={product.name}
            className="aspect-square w-full"
          />
        </div>

        <div>
          <h1 className="font-display text-3xl font-bold text-maroon">{product.name}</h1>
          <p className="mt-2 flex items-center gap-1.5 font-medium text-peacock-deep">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2C8 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            Made in {product.region}
          </p>
          <p className="mt-4 text-3xl font-bold text-maroon">{formatMoney(product.priceCents)}</p>
          <p className="mt-4 leading-relaxed text-ink/85">{product.description}</p>

          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 rounded-xl bg-sand p-4 text-sm">
            <div>
              <dt className="font-semibold text-peacock-deep">Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div>
              <dt className="font-semibold text-peacock-deep">Technique</dt>
              <dd>{product.technique}</dd>
            </div>
            <div>
              <dt className="font-semibold text-peacock-deep">Workshop</dt>
              <dd>{product.source.name}</dd>
            </div>
            <div>
              <dt className="font-semibold text-peacock-deep">In stock</dt>
              <dd>{product.inStock > 0 ? `${product.inStock} available` : "Out of stock"}</dd>
            </div>
          </dl>

          <div className="mt-6">
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      {/* Provenance + transparency */}
      <section className="mt-14 grid gap-8 lg:grid-cols-2" aria-labelledby="provenance-heading">
        <div className="rounded-2xl border border-turmeric/25 bg-white p-6">
          <h2 id="provenance-heading" className="font-display text-xl font-bold text-maroon">
            Where this piece was born
          </h2>
          <div className="mt-4 grid items-center gap-4 sm:grid-cols-2">
            <IndiaMap
              pins={[{ name: product.source.city, lat: product.source.lat, lng: product.source.lng }]}
              showLabels
              className="w-full max-w-[260px] justify-self-center"
            />
            <div>
              <p className="font-display font-bold text-peacock-deep">
                {product.source.name}
              </p>
              <p className="text-sm text-ink/60">
                {product.source.city}, {product.source.state} · partners since {product.source.since}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">{product.source.story}</p>
              <Link href="/sources" className="mt-3 inline-block text-sm font-semibold text-peacock hover:underline">
                See all our sources →
              </Link>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-turmeric/25 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-maroon">The journey</h2>
            <div className="mt-4">
              <JourneySteps journey={journey} />
            </div>
          </div>
          <div className="rounded-2xl border border-turmeric/25 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-maroon">
              Where your {formatMoney(product.priceCents)} goes
            </h2>
            <p className="mt-1 mb-4 text-sm text-ink/70">
              We publish this split for every item. No fine print.
            </p>
            <CostBar breakdown={breakdown} totalCents={product.priceCents} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-2xl font-bold text-maroon">
            More from {product.source.name}
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
