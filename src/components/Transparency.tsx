import { formatMoney } from "@/lib/format";

export type JourneyStep = { step: string; place: string; detail: string };
export type CostBreakdown = {
  artisanCents: number;
  logisticsCents: number;
  marginCents: number;
};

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
  breakdown,
  totalCents,
}: {
  breakdown: CostBreakdown;
  totalCents: number;
}) {
  const segments = [
    {
      label: "To the artisan & store",
      cents: breakdown.artisanCents,
      color: "var(--peacock)",
    },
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
          <li key={s.label} className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <span
                aria-hidden
                className="inline-block h-3 w-3 rounded-sm"
                style={{ background: s.color }}
              />
              {s.label}
            </span>
            <span className="font-semibold">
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
