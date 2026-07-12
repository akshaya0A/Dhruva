// Deterministic SVG artwork standing in for product photography.
// Each product's hue + motif produces a unique, on-theme textile pattern.

type Props = {
  hue: number;
  motif: string;
  className?: string;
  title?: string;
};

export default function ProductArt({ hue, motif, className, title }: Props) {
  const bg = `hsl(${hue} 48% 90%)`;
  const mid = `hsl(${hue} 55% 55%)`;
  const deep = `hsl(${hue} 60% 32%)`;
  const accent = `hsl(${(hue + 160) % 360} 50% 45%)`;

  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={title ?? "Textile pattern"}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="200" height="200" fill={bg} />
      {motif === "paisley" && (
        <g>
          {[0, 1, 2].map((row) =>
            [0, 1, 2].map((col) => (
              <g
                key={`${row}-${col}`}
                transform={`translate(${18 + col * 66 + (row % 2) * 22}, ${14 + row * 62}) rotate(${(row + col) % 2 ? 18 : -12} 24 28)`}
              >
                <path
                  d="M24 4 C40 8 44 26 36 40 C30 50 16 52 10 44 C4 36 8 24 18 22 C26 20 30 28 26 33"
                  fill="none"
                  stroke={deep}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx="22" cy="30" r="3.5" fill={accent} />
              </g>
            )),
          )}
        </g>
      )}
      {motif === "blockprint" && (
        <g>
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <g key={`${row}-${col}`} transform={`translate(${25 + col * 50}, ${25 + row * 50})`}>
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <ellipse
                    key={a}
                    cx="0"
                    cy="-10"
                    rx="4.5"
                    ry="9"
                    fill={(row + col) % 2 ? mid : deep}
                    transform={`rotate(${a})`}
                  />
                ))}
                <circle r="4" fill={accent} />
              </g>
            )),
          )}
        </g>
      )}
      {motif === "ikat" && (
        <g>
          {[0, 1, 2, 3, 4].map((row) => (
            <g key={row}>
              {[0, 1, 2, 3, 4].map((col) => (
                <path
                  key={col}
                  d={`M${col * 40 + 20} ${row * 40} l18 20 l-18 20 l-18 -20 Z`}
                  fill={(row + col) % 2 ? deep : mid}
                  opacity="0.9"
                  stroke={bg}
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
              ))}
            </g>
          ))}
        </g>
      )}
      {motif === "temple" && (
        <g>
          {[0, 1, 2].map((band) => (
            <g key={band} transform={`translate(0, ${30 + band * 60})`}>
              <rect x="0" y="18" width="200" height="4" fill={deep} />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <path
                  key={i}
                  d={`M${i * 30} 18 l15 -22 l15 22 Z`}
                  fill={band % 2 ? mid : deep}
                />
              ))}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <circle key={i} cx={i * 30 + 15} cy="30" r="3" fill={accent} />
              ))}
            </g>
          ))}
        </g>
      )}
      {motif === "bandhani" && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => (
              <g
                key={`${row}-${col}`}
                transform={`translate(${17 + col * 34 + (row % 2) * 17}, ${17 + row * 34})`}
              >
                <circle r="7" fill="none" stroke={deep} strokeWidth="2.5" strokeDasharray="3 2.5" />
                <circle r="2.2" fill={(row + col) % 3 ? mid : accent} />
              </g>
            )),
          )}
        </g>
      )}
      <rect width="200" height="200" fill={`hsl(${hue} 60% 25%)`} opacity="0.05" />
    </svg>
  );
}
