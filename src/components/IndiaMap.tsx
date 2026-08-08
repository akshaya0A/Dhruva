import Link from "next/link";

// Real Natural Earth coastline data, not a hand-drawn approximation. If the
// shape ever needs regenerating, rerun the extraction described at the top of
// indiaOutline.ts — do not hand-edit the coordinates, and keep the projection
// in sync with project() below or the pins will drift off the map.
import { INDIA_PATH } from "./indiaOutline";
import { INDIA_STATES } from "./indiaStates";

export function project(lat: number, lng: number): { x: number; y: number } {
  return { x: (lng - 67) * 10, y: (37.5 - lat) * 10 };
}

export type MapPin = {
  name: string;
  lat: number;
  lng: number;
  href?: string;
  active?: boolean;
};

type Props = {
  pins: MapPin[];
  className?: string;
  showLabels?: boolean;
  /** State names to tint, e.g. the states we actually source from. Must match
   *  Natural Earth spelling — the same strings the Source records use. */
  highlightStates?: string[];
};

const LABEL_GAP = 12; // minimum vertical clearance between two labels
const LABEL_DX = 9; // gap between a pin and the start of its label
const CHAR_W = 5.6; // approximate advance width at fontSize 11

// Pins sit exactly where their coordinates put them, but labels for nearby
// workshops (Srikalahasti and Kanchipuram are barely a degree apart) would
// collide. Walk top to bottom and nudge a label down only when it actually
// clashes with one already placed — two labels at the same latitude but on
// opposite sides of the country do not, so they should not be moved.
function layout(pins: MapPin[], showLabels: boolean) {
  const placed = pins
    .map((pin) => ({ pin, ...project(pin.lat, pin.lng) }))
    .sort((a, b) => a.y - b.y);

  const done: { left: number; right: number; labelY: number }[] = [];
  return placed.map((p) => {
    if (!showLabels) return { ...p, labelY: p.y + 4 };

    const left = p.x + LABEL_DX;
    const right = left + p.pin.name.length * CHAR_W;
    let labelY = p.y + 4;
    for (const other of done) {
      const overlapsX = left < other.right && right > other.left;
      if (overlapsX && Math.abs(labelY - other.labelY) < LABEL_GAP) {
        labelY = other.labelY + LABEL_GAP;
      }
    }
    done.push({ left, right, labelY });
    return { ...p, labelY };
  });
}

// The map renders on the maroon hero and on the cream sources page, so the
// treatment has to hold up on both: warm gradient land, a soft turmeric haze
// off the coastline for depth, and a gold hairline edge. Nothing here depends
// on the backdrop being dark or light.
export default function IndiaMap({
  pins,
  className,
  showLabels = false,
  highlightStates = [],
}: Props) {
  const sourced = new Set(highlightStates);
  return (
    <svg
      viewBox="0 0 315 310"
      role="img"
      aria-label={`Map of India showing ${pins.map((p) => p.name).join(", ")}`}
      className={className}
    >
      <defs>
        <linearGradient id="dhruva-land" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="var(--cream)" />
          <stop offset="55%" stopColor="var(--sand)" />
          <stop offset="100%" stopColor="#eaddc6" />
        </linearGradient>
        {/* Blurred copy of the coast, drawn underneath, reads as a warm haze
            where the land meets the background. */}
        <filter id="dhruva-haze" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
        {/* The outline is ~6KB of path data and five layers below need it, so
            declare it once and <use> it — repeating the d attribute would add
            about 24KB to the server-rendered HTML of every page. */}
        <path id="dhruva-coast" d={INDIA_PATH} />
        {/* State geometry is 1:50m against a 1:10m coastline, so it can sit a
            few tenths of a unit past the shore. Clipping to the outline keeps
            the coast crisp no matter how the two datasets disagree. */}
        <clipPath id="dhruva-land-clip">
          <use href="#dhruva-coast" />
        </clipPath>
      </defs>

      <use
        href="#dhruva-coast"
        fill="none"
        stroke="var(--turmeric)"
        strokeWidth="7"
        strokeLinejoin="round"
        opacity="0.35"
        filter="url(#dhruva-haze)"
      />
      <use href="#dhruva-coast" fill="url(#dhruva-land)" />

      <g clipPath="url(#dhruva-land-clip)">
        {INDIA_STATES.map((state) => (
          <path
            key={state.name}
            d={state.d}
            fill={sourced.has(state.name) ? "var(--marigold)" : "transparent"}
            fillOpacity={sourced.has(state.name) ? 0.22 : 0}
            stroke="var(--turmeric)"
            strokeWidth="0.45"
            strokeOpacity="0.35"
            strokeLinejoin="round"
          />
        ))}
      </g>

      {/* Coast drawn last so state lines never cross it. The marigold hairline
          catches the light the way zari thread does. */}
      <use
        href="#dhruva-coast"
        fill="none"
        stroke="var(--turmeric)"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <use
        href="#dhruva-coast"
        fill="none"
        stroke="var(--marigold)"
        strokeWidth="0.6"
        strokeLinejoin="round"
        opacity="0.55"
      />

      {layout(pins, showLabels).map(({ pin, x, y, labelY }) => {
        const dot = (
          <g>
            {pin.active !== false && (
              <circle cx={x} cy={y} r="9" fill="var(--marigold)" opacity="0.3">
                <animate
                  attributeName="r"
                  values="5.5;10.5;5.5"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.32;0.06;0.32"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </circle>
            )}
            <circle cx={x} cy={y} r="5.6" fill="var(--cream)" />
            <circle
              cx={x}
              cy={y}
              r="4"
              fill="var(--maroon)"
              stroke="var(--marigold)"
              strokeWidth="1.2"
            />
            {showLabels && (
              // paintOrder puts the cream stroke behind the glyphs, giving each
              // label a halo so it stays readable over land, coast or sea.
              <text
                x={x + 9}
                y={labelY}
                fontSize="11"
                fill="var(--ink)"
                fontFamily="var(--font-sans)"
                fontWeight="500"
                stroke="var(--cream)"
                strokeWidth="3"
                paintOrder="stroke"
                strokeLinejoin="round"
              >
                {pin.name}
              </text>
            )}
          </g>
        );
        return pin.href ? (
          <Link key={pin.name} href={pin.href} aria-label={pin.name}>
            {dot}
          </Link>
        ) : (
          <g key={pin.name}>{dot}</g>
        );
      })}
    </svg>
  );
}
