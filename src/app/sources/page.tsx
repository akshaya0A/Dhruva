import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import IndiaMap from "@/components/IndiaMap";

export const metadata: Metadata = {
  title: "Our Sources",
  description:
    "Every partner store and artisan workshop Dhruva buys from in India, listed openly — who they are, where they are, and what they make.",
};

export default async function SourcesPage() {
  const sources = await prisma.source.findMany({
    orderBy: { state: "asc" },
    include: { _count: { select: { products: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-maroon">Our sources</h1>
      <p className="mt-2 max-w-2xl text-ink/80">
        Transparency starts with names and places. These are the {sources.length}{" "}
        workshops and stores across India we buy from directly — no agents, no
        anonymous wholesalers. Every product on this site traces back to one of
        these pins.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <IndiaMap
            pins={sources.map((s) => ({ name: s.city, lat: s.lat, lng: s.lng }))}
            highlightStates={sources.map((s) => s.state)}
            showLabels
            className="w-full max-w-md"
          />
          <p className="mt-2 text-xs text-ink/50">Pin positions use real coordinates.</p>
        </div>

        <ul className="space-y-4">
          {sources.map((s) => (
            <li key={s.id} className="rounded-2xl border border-turmeric/25 bg-white p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-peacock-deep">{s.name}</h2>
                <span className="text-sm font-medium text-ink/60">
                  {s.city}, {s.state}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-turmeric">
                {s.craft} · partners since {s.since}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">{s.story}</p>
              <Link
                href={`/shop?state=${encodeURIComponent(s.state)}`}
                className="mt-3 inline-block text-sm font-semibold text-peacock hover:underline"
              >
                Shop {s._count.products} {s._count.products === 1 ? "piece" : "pieces"} from{" "}
                {s.state} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
