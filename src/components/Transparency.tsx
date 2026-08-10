import { formatMoney } from "@/lib/format";

export type JourneyStep = { step: string; place: string; detail: string };

// Artisan pay is recorded per piece now, so the product only stores the two
// shares that cannot be attributed to one maker.
export type CostBreakdown = {
  logisticsCents: number;
  marginCents: number;
};

export type CostSegment = { label: string; sublabel?: string; cents: number; color: string };

// Each maker gets their own band, in a peacock ramp so the artisan share still
// reads as one block against the turmeric and maroon of logistics and margin.
const ARTISAN_COLORS = ["var(--peacock)", "#12897f", "#1aa093"];

export function artisanSegments(
  pieces: { name: string; artisanCents: number; source: { name: string; city: string } }[],
): CostSegment[] {
  return pieces.map((piece, i) => ({
    label: piece.source.name,
    sublabel: `${piece.name} · ${piece.source.city}`,
    cents: piece.artisanCents,
    color: ARTISAN_COLORS[i % ARTISAN_COLORS.length],
  }));
}

export function JourneySteps({ journey }: { journey: JourneyStep[] }) {
  return (
    <ol className="relative space-y-5 border-l-2 border-turmeric/40 pl-6">
      {journey.map((step, i) => (
        <li key={i} className="relative">
          <span
            aria-hidden
            className="absolute top-1 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-turmeric bg-cream"
          >
            {i === journey.length - 1 && (
              <span className="h-1.5 w-1.5 rounded-full bg-maroon" />
            )}
          </span>
          <p className="text-sm font-bold text-maroon">
            {step.step} <span className="font-medium text-peacock-deep">· {step.place}</span>
          </p>
          <p className="mt-0.5 text-sm text-ink/80">{step.detail}</p>
        </li>
      ))}
    </ol>
  );
}

export function CostBar({
  artisans,
  breakdown,
  totalCents,
}: {
  /** One entry per maker in the set — published individually, not pooled. */
  artisans: CostSegment[];
  breakdown: CostBreakdown;
  totalCents: number;
}) {
  const segments: CostSegment[] = [
    ...artisans,
    { label: "Shipping, customs & insurance", cents: breakdown.logisticsCents, color: "var(--turmeric)" },
    { label: "Dhruva (our work & margin)", cents: breakdown.marginCents, color: "var(--maroon)" },
  ];

  return (
    <div>
      <div
        className="flex h-6 w-full overflow-hidden rounded-full"
        role="img"
        aria-label={segments
          .map((s) => `${s.label}: ${formatMoney(s.cents)}`)
          .join("; ")}
      >
        {segments.map((s) => (
          <div
            key={s.label}
            style={{ width: `${(s.cents / totalCents) * 100}%`, background: s.color }}
          />
        ))}
      </div>
      <ul className="mt-3 space-y-1.5 text-sm">
        {segments.map((s) => (
          <li key={`${s.label}-${s.sublabel ?? ""}`} className="flex items-start justify-between gap-3">
            <span className="flex items-start gap-2">
              <span
                aria-hidden
                className="mt-1 inline-block h-3 w-3 shrink-0 rounded-sm"
                style={{ background: s.color }}
              />
              <span>
                {s.label}
                {s.sublabel && (
                  <span className="block text-xs text-ink/55">{s.sublabel}</span>
                )}
              </span>
            </span>
            <span className="shrink-0 font-semibold">
              {formatMoney(s.cents)}{" "}
              <span className="font-normal text-ink/60">
                ({Math.round((s.cents / totalCents) * 100)}%)
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
