import Link from "next/link";

// Outline of India, traced from real coastline and border coordinates and run
// through the same equirectangular projection as the pins below, so the shape
// and the workshop markers stay in agreement.
const INDIA_PATH =
  "M100,5 L93,16 L108,20 L119,31 L131,30 L124,49 L117,62 L140,73 " +
  "L155,72 L170,82 L190,94 L211,96 L219,102 L221,107 L250,100 L270,99 " +
  "L284,95 L295,81 L304,92 L299,102 L303,110 L295,120 L281,135 L275,145 " +
  "L264,153 L256,156 L253,145 L244,138 L242,126 L230,123 L227,114 L215,110 " +
  "L211,123 L217,132 L210,143 L219,155 L200,160 L199,165 L195,174 L181,180 " +
  "L173,186 L163,194 L153,205 L142,212 L139,218 L132,225 L131,240 L128,255 " +
  "L125,266 L119,282 L112,287 L105,294 L100,292 L95,285 L90,275 L88,263 " +
  "L78,246 L71,227 L65,215 L60,197 L58,184 L57,170 L56,158 L59,152 " +
  "L52,158 L40,167 L30,167 L21,154 L28,149 L33,145 L19,139 L12,136 " +
  "L18,132 L30,132 L36,118 L40,97 L59,95 L64,76 L76,65 L75,50 " +
  "L83,35 L70,28 L69,20 L85,8 Z";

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
