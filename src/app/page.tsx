import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { SET_TYPES } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import IndiaMap from "@/components/IndiaMap";

export default async function Home() {
  const [featured, sources] = await Promise.all([
    prisma.product.findMany({
      take: 4,
      orderBy: { priceCents: "desc" },
      include: { pieces: { select: { id: true, kind: true } } },
    }),
    prisma.source.findMany(),
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="motif-band bg-maroon text-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:py-24 md:grid-cols-2">
          <div>
            <p className="mb-3 inline-block rounded-full border border-marigold/50 px-3 py-1 text-xs font-semibold tracking-widest text-marigold uppercase">
              ధ్రువ · Dhruva · The Pole Star
            </p>
            <h1 className="font-display text-4xl leading-tight font-bold sm:text-5xl">
              The whole look, not just the outfit.
            </h1>
            <p className="mt-4 max-w-lg text-lg text-cream/85">
              Every Dhruva order arrives as a complete set — the garment, the
              matching bangles, the earrings. Three crafts, often three
              different towns, and we name every workshop and publish what each
              one was paid.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="focus-ring rounded-lg bg-marigold px-6 py-3 font-semibold text-maroon-deep transition hover:brightness-105"
              >
                Shop the sets
              </Link>
              <Link
                href="/sources"
                className="focus-ring rounded-lg border border-cream/40 px-6 py-3 font-semibold text-cream transition hover:bg-cream/10"
              >
                Meet our artisans
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <IndiaMap
              pins={sources.map((s) => ({ name: s.city, lat: s.lat, lng: s.lng }))}
              highlightStates={sources.map((s) => s.state)}
              className="w-full drop-shadow-lg"
            />
            <p className="mt-2 text-center text-xs text-cream/70">
              {sources.length} partner workshops across India — every one listed openly.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-4 py-12" aria-labelledby="browse-heading">
        <h2 id="browse-heading" className="font-display text-2xl font-bold text-maroon">
          Browse by occasion
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SET_TYPES.map((t) => (
            <Link
              key={t.slug}
              href={`/shop?setType=${t.slug}`}
              className="focus-ring rounded-xl border border-turmeric/25 bg-white px-4 py-5 text-center font-semibold text-ink transition hover:border-maroon hover:text-maroon"
            >
              {t.label}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="featured-heading">
        <div className="flex items-baseline justify-between">
          <h2 id="featured-heading" className="font-display text-2xl font-bold text-maroon">
            Loom to Seattle: this week&apos;s arrivals
          </h2>
          <Link href="/shop" className="focus-ring text-sm font-semibold text-peacock hover:underline">
            View all →
          </Link>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Transparency promise */}
      <section className="bg-sand" aria-labelledby="promise-heading">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 id="promise-heading" className="font-display text-center text-3xl font-bold text-maroon">
            Our promise: nothing hidden
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-ink/80">
            Like the pole star our name comes from, we hold one fixed point:
            you should know exactly what your money supports.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                title: "Nothing left to match",
                body: "Bangles and earrings are chosen for the garment before it ships. No hunting for accessories that almost work.",
              },
              {
                title: "Three workshops, all named",
                body: "A set usually crosses three towns. Every product page pins each one on the map and tells you who works there.",
              },
              {
                title: "Paid, per maker",
                body: "We publish what each workshop received — the weaver, the bangle maker and the silversmith separately, not one lumped-together figure.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-xl border border-turmeric/25 bg-cream p-6">
                <h3 className="font-display text-lg font-bold text-peacock-deep">{card.title}</h3>
                <p className="mt-2 text-sm text-ink/80">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
