import Link from "next/link";

// Stylized outline of India. Pins are placed with a simple equirectangular
// projection so real latitude/longitude values land in the right region.
const INDIA_PATH =
  "M100,5 L65,30 L70,50 L45,80 L25,115 L12,138 L32,148 L20,157 L50,168 " +
  "L58,185 L65,215 L79,246 L92,275 L105,294 L128,272 L133,244 L132,217 " +
  "L153,198 L180,177 L200,159 L210,155 L214,140 L220,118 L240,110 L265,102 " +
  "L300,90 L292,115 L280,140 L272,152 L260,138 L250,124 L238,120 L226,114 " +
  "L200,100 L170,92 L140,80 L118,62 L108,35 Z";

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
};

export default function IndiaMap({ pins, className, showLabels = false }: Props) {
  return (
    <svg
      viewBox="0 0 315 310"
      role="img"
      aria-label={`Map of India showing ${pins.map((p) => p.name).join(", ")}`}
      className={className}
    >
      <path
        d={INDIA_PATH}
        fill="var(--sand)"
        stroke="var(--turmeric)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {pins.map((pin) => {
        const { x, y } = project(pin.lat, pin.lng);
        const dot = (
          <g>
            {pin.active !== false && (
              <circle cx={x} cy={y} r="9" fill="var(--maroon)" opacity="0.25">
                <animate attributeName="r" values="6;11;6" dur="2.4s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={x} cy={y} r="4.5" fill="var(--maroon)" stroke="var(--cream)" strokeWidth="1.5" />
            {showLabels && (
              <text
                x={x + 8}
                y={y + 4}
                fontSize="11"
                fill="var(--ink)"
                fontFamily="var(--font-sans)"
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
