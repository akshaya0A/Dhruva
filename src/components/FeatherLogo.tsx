// The Dhruva feather mark — a flowing quill with teal, terracotta, and
// marigold barbs, drawn to match the brand illustration.
type Props = {
  size?: number;
  className?: string;
};

export default function FeatherLogo({ size = 30, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      className={className}
      aria-hidden
    >
      <g transform="translate(150 152) rotate(33) scale(0.92 1.08)">
        {/* Left barbs — marigold & orange flames */}
        <path d="M0,-95 C-18,-100 -30,-88 -32,-70 C-20,-72 -8,-78 0,-78 Z" fill="#F2B33D" />
        <path d="M0,-72 C-24,-74 -40,-58 -42,-36 C-26,-42 -10,-52 0,-52 Z" fill="#EC8843" />
        <path d="M0,-48 C-28,-46 -48,-26 -50,-2 C-32,-12 -12,-26 0,-26 Z" fill="#F2B33D" />
        <path d="M0,-20 C-30,-14 -52,8 -54,34 C-34,22 -12,2 0,2 Z" fill="#E57C3B" />
        <path d="M0,6 C-30,16 -50,42 -50,66 C-32,52 -12,30 0,28 Z" fill="#F2B33D" />
        {/* Loose fluff near the quill */}
        <path d="M-8,52 C-22,62 -32,76 -36,92" stroke="#EC8843" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M-2,68 C-12,78 -20,90 -24,104" stroke="#F2B33D" strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Right barbs — teal tip down through terracotta and red */}
        <path d="M0,-128 C18,-134 38,-122 44,-100 C48,-80 36,-64 18,-58 C8,-56 2,-60 0,-64 Z" fill="#2E7E8F" />
        <path d="M0,-62 C22,-58 40,-44 42,-22 C30,-24 12,-30 0,-34 Z" fill="#205F6E" />
        <path d="M0,-32 C24,-26 44,-10 44,14 C30,8 10,-2 0,-4 Z" fill="#BF6153" />
        <path d="M0,-2 C22,6 40,22 40,44 C26,36 8,24 0,22 Z" fill="#9C5B36" />
        <path d="M0,24 C20,32 36,48 34,68 C22,60 6,48 0,46 Z" fill="#B14B41" />

        {/* White notches cut into the vane */}
        <path d="M10,-110 L32,-84" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.95" />
        <path d="M14,-16 L34,2" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" opacity="0.95" />

        {/* Shaft — white through the vane, dark exposed quill */}
        <path d="M0,-126 C4,-60 2,10 -2,66" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M-2,66 C-6,95 -12,112 -22,126" stroke="#3A2C41" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}
