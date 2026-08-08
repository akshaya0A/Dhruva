import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CATEGORIES } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import IndiaMap from "@/components/IndiaMap";

export default async function Home() {
  const [featured, sources] = await Promise.all([
    prisma.product.findMany({ take: 4, orderBy: { priceCents: "desc" } }),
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
              Every thread has a home.
            </h1>
            <p className="mt-4 max-w-lg text-lg text-cream/85">
              We bring authentic Indian craftsmanship from the streets of India
              to Seattle — with full transparency about where each piece comes
              from, who made it, and what they were paid.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="focus-ring rounded-lg bg-marigold px-6 py-3 font-semibold text-maroon-deep transition hover:brightness-105"
              >
                Shop the collection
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
          Browse by category
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              className="focus-ring rounded-xl border border-turmeric/25 bg-white px-4 py-5 text-center font-semibold text-ink transition hover:border-maroon hover:text-maroon"
            >
              {c.label}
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
                title: "A pin on the map",
                body: "Every product page shows the exact town in India it came from, and the story of the workshop that made it.",
              },
              {
                title: "The full journey",
                body: "From the artisan's loom to your door in Seattle — every step of the supply chain, spelled out on every product.",
              },
              {
                title: "An honest price split",
                body: "We publish what the artisan and store received, what shipping cost, and what we keep. On every single item.",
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
