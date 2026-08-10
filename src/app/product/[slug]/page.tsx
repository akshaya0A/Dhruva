import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatMoney, setTypeLabel, pieceKindLabel } from "@/lib/format";
import ProductArt from "@/components/ProductArt";
import IndiaMap from "@/components/IndiaMap";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import {
  JourneySteps,
  CostBar,
  artisanSegments,
  type JourneyStep,
  type CostBreakdown,
} from "@/components/Transparency";

type Params = Promise<{ slug: string }>;

const withPieces = {
  source: true,
  pieces: { orderBy: { position: "asc" }, include: { source: true } },
} as const;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { pieces: true },
  });
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: `${product.description} A ${product.pieces.length}-piece set, every piece traced to the workshop that made it.`,
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: withPieces,
  });
  if (!product) notFound();

  const journey = JSON.parse(product.journey) as JourneyStep[];
  const breakdown = JSON.parse(product.costBreakdown) as CostBreakdown;

  // One pin per workshop, even when two pieces come from the same one.
  const workshops = [...new Map(product.pieces.map((p) => [p.source.id, p.source])).values()];

  const related = await prisma.product.findMany({
    where: { sourceId: product.sourceId, id: { not: product.id } },
    take: 3,
    include: { pieces: { select: { id: true, kind: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-ink/60">
        <Link href="/shop" className="hover:text-maroon">Shop</Link>
        {" / "}
        <Link href={`/shop?setType=${product.setType}`} className="hover:text-maroon">
          {setTypeLabel(product.setType)}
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
          <span className="inline-block rounded-full bg-maroon px-3 py-1 text-xs font-semibold text-cream">
            {setTypeLabel(product.setType)} · {product.pieces.length}-piece set
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold text-maroon">{product.name}</h1>
          <p className="mt-2 flex items-center gap-1.5 font-medium text-peacock-deep">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M12 2C8 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
            {workshops.length} workshops across {new Set(workshops.map((w) => w.state)).size} states
          </p>
          <p className="mt-4 text-3xl font-bold text-maroon">{formatMoney(product.priceCents)}</p>
          <p className="mt-1 text-sm text-ink/60">Complete set — nothing sold separately.</p>
          <p className="mt-4 leading-relaxed text-ink/85">{product.description}</p>

          <p className="mt-5 text-sm font-semibold text-peacock-deep">
            {product.inStock > 0 ? `${product.inStock} sets available` : "Out of stock"}
          </p>

          <div className="mt-4">
            <AddToCart product={product} />
          </div>
        </div>
      </div>

      {/* What's in the set */}
      <section className="mt-14" aria-labelledby="pieces-heading">
        <h2 id="pieces-heading" className="font-display text-2xl font-bold text-maroon">
          What&rsquo;s in the set
        </h2>
        <p className="mt-1 text-sm text-ink/70">
          Three pieces, three workshops. We name every one.
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {product.pieces.map((piece) => (
            <article
              key={piece.id}
              className="flex flex-col rounded-2xl border border-turmeric/25 bg-white p-5"
            >
              <span className="text-xs font-semibold tracking-wide text-turmeric uppercase">
                {pieceKindLabel(piece.kind)}
              </span>
              <h3 className="font-display mt-1 text-lg font-bold text-ink">{piece.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">{piece.detail}</p>
              <dl className="mt-4 space-y-1 text-sm">
                <div className="flex gap-2">
                  <dt className="font-semibold text-peacock-deep">Material</dt>
                  <dd className="text-ink/80">{piece.material}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-peacock-deep">Technique</dt>
                  <dd className="text-ink/80">{piece.technique}</dd>
                </div>
              </dl>
              <div className="mt-4 border-t border-turmeric/20 pt-3 text-sm">
                <p className="font-semibold text-ink">{piece.source.name}</p>
                <p className="text-ink/60">
                  {piece.source.city}, {piece.source.state}
                </p>
                <p className="mt-1 text-peacock-deep">
                  Maker paid {formatMoney(piece.artisanCents)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Provenance + transparency */}
      <section className="mt-14 grid gap-8 lg:grid-cols-2" aria-labelledby="provenance-heading">
        <div className="rounded-2xl border border-turmeric/25 bg-white p-6">
          <h2 id="provenance-heading" className="font-display text-xl font-bold text-maroon">
            Where this set was born
          </h2>
          <div className="mt-4 grid items-center gap-4 sm:grid-cols-2">
            <IndiaMap
              pins={workshops.map((w) => ({ name: w.city, lat: w.lat, lng: w.lng }))}
              highlightStates={workshops.map((w) => w.state)}
              showLabels
              className="w-full max-w-[280px] justify-self-center"
            />
            <ul className="space-y-4">
              {workshops.map((w) => (
                <li key={w.id}>
                  <p className="font-display font-bold text-peacock-deep">{w.name}</p>
                  <p className="text-sm text-ink/60">
                    {w.city}, {w.state} · {w.craft} · since {w.since}
                  </p>
                </li>
              ))}
              <li>
                <Link href="/sources" className="text-sm font-semibold text-peacock hover:underline">
                  See all our sources →
                </Link>
              </li>
            </ul>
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
              Each maker is listed separately — we publish what every workshop was paid, not a
              single lumped-together artisan figure.
            </p>
            <CostBar
              artisans={artisanSegments(product.pieces)}
              breakdown={breakdown}
              totalCents={product.priceCents}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="font-display text-2xl font-bold text-maroon">
            More sets woven at {product.source.name}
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
