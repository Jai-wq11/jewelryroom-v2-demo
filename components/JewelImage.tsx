import { cn } from "@/lib/utils";

type Props = {
  seed: string;
  category: string;
  className?: string;
  alt?: string;
};

// Sophisticated jewel-tone palettes per category
const PALETTES: Record<string, [string, string, string, string]> = {
  Rings:        ["#16140f", "#2a241c", "#b8985a", "#e6d4ac"],
  Earrings:     ["#181620", "#2c2735", "#d4bf8e", "#f0e3c2"],
  Necklaces:    ["#101820", "#1f2a36", "#c2c8d4", "#e8e8ec"],
  Bracelets:    ["#1f1719", "#322325", "#b76e79", "#e6c7cc"],
  Pendants:     ["#161c18", "#252e26", "#b8985a", "#d4bf8e"],
  Watches:      ["#0d0d0d", "#1c1c1c", "#9a8459", "#c9a96e"],
  "Loose Stones": ["#0f1822", "#1f2c3d", "#cdd9e8", "#f0f3f8"],
};

function hashSeed(seed: string): number {
  let h = 5381;
  for (let i = 0; i < seed.length; i++) h = ((h << 5) + h + seed.charCodeAt(i)) >>> 0;
  return h;
}

export function JewelImage({ seed, category, className, alt }: Props) {
  const [c1, c2, c3, c4] = PALETTES[category] ?? PALETTES.Rings;
  const h = hashSeed(seed);
  const cx = 38 + (h % 25);
  const cy = 35 + ((h >> 5) % 25);
  const r1 = 16 + ((h >> 10) % 12);
  const rot = (h >> 15) % 360;
  const sparkle1x = 22 + ((h >> 20) % 56);
  const sparkle1y = 18 + ((h >> 24) % 60);

  const id = `g-${seed}`;
  const sid = `s-${seed}`;
  const lid = `l-${seed}`;

  return (
    <div
      role="img"
      aria-label={alt ?? `${category} preview`}
      className={cn("relative overflow-hidden", className)}
      style={{
        background: `radial-gradient(circle at ${cx}% ${cy}%, ${c2} 0%, ${c1} 65%)`,
      }}
    >
      <svg
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={id} cx="50%" cy="42%" r="58%">
            <stop offset="0%" stopColor={c4} stopOpacity="0.95" />
            <stop offset="35%" stopColor={c3} stopOpacity="0.55" />
            <stop offset="100%" stopColor={c1} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={sid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={lid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c3} stopOpacity="0.9" />
            <stop offset="100%" stopColor={c3} stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Soft halo behind subject */}
        <ellipse cx="100" cy="105" rx="72" ry="68" fill={`url(#${id})`} />

        {category === "Rings" || category === "Pendants" ? (
          <g transform={`rotate(${rot * 0.02} 100 110)`}>
            {/* Band */}
            <ellipse cx="100" cy="125" rx={r1 * 1.6} ry={r1 * 0.55} fill="none" stroke={`url(#${lid})`} strokeWidth="3.2" />
            <ellipse cx="100" cy="125" rx={r1 * 1.6} ry={r1 * 0.55} fill="none" stroke={c4} strokeWidth="0.8" opacity="0.6" />
            {/* Center stone with facets */}
            <circle cx="100" cy="92" r={r1 * 0.95} fill={c1} />
            <circle cx="100" cy="92" r={r1 * 0.95} fill={`url(#${id})`} />
            <polygon
              points={`100,${92 - r1 * 0.7} ${100 + r1 * 0.55},92 100,${92 + r1 * 0.7} ${100 - r1 * 0.55},92`}
              fill={c4} opacity="0.45"
            />
            <polygon
              points={`100,${92 - r1 * 0.45} ${100 + r1 * 0.32},92 100,${92 + r1 * 0.45} ${100 - r1 * 0.32},92`}
              fill="#ffffff" opacity="0.55"
            />
            <ellipse cx={100 - r1 * 0.35} cy={92 - r1 * 0.32} rx="3" ry="1.6" fill="#ffffff" opacity="0.75" />
          </g>
        ) : category === "Earrings" ? (
          <>
            {[68, 132].map((x) => (
              <g key={x}>
                {/* Hook */}
                <path d={`M ${x} 60 Q ${x - 6} 65 ${x} 78`} fill="none" stroke={c3} strokeWidth="1.2" />
                {/* Drop stone */}
                <ellipse cx={x} cy="108" rx="14" ry="20" fill={c1} />
                <ellipse cx={x} cy="108" rx="14" ry="20" fill={`url(#${id})`} />
                <ellipse cx={x - 4} cy="100" rx="3.5" ry="6" fill="#ffffff" opacity="0.6" />
              </g>
            ))}
          </>
        ) : category === "Necklaces" || category === "Bracelets" ? (
          <>
            <path d={`M 26 ${85 + (h % 6)} Q 100 ${145 + (h % 10)} 174 ${85 + (h % 6)}`} fill="none" stroke={c3} strokeWidth="1.6" opacity="0.85" />
            <path d={`M 26 ${88 + (h % 6)} Q 100 ${148 + (h % 10)} 174 ${88 + (h % 6)}`} fill="none" stroke={c4} strokeWidth="0.6" opacity="0.5" />
            {/* Pendant */}
            <circle cx="100" cy={138 + (h % 10)} r="13" fill={c1} />
            <circle cx="100" cy={138 + (h % 10)} r="13" fill={`url(#${id})`} />
            <ellipse cx="96" cy={134 + (h % 10)} rx="3" ry="1.8" fill="#ffffff" opacity="0.65" />
          </>
        ) : category === "Watches" ? (
          <g>
            {/* Strap */}
            <rect x="68" y="50" width="64" height="100" rx="14" fill={c2} />
            <rect x="68" y="50" width="64" height="100" rx="14" fill="none" stroke={c3} strokeWidth="0.6" opacity="0.4" />
            {/* Case */}
            <circle cx="100" cy="100" r="34" fill="#0a0a0a" />
            <circle cx="100" cy="100" r="34" fill="none" stroke={c3} strokeWidth="1.4" />
            <circle cx="100" cy="100" r="30" fill="none" stroke={c4} strokeWidth="0.5" opacity="0.5" />
            {/* Hands */}
            <line x1="100" y1="100" x2="100" y2="76" stroke={c4} strokeWidth="2" strokeLinecap="round" />
            <line x1="100" y1="100" x2="118" y2="100" stroke={c4} strokeWidth="2" strokeLinecap="round" />
            <circle cx="100" cy="100" r="2" fill={c4} />
            {/* Hour markers */}
            {[0, 90, 180, 270].map((a) => {
              const rad = (a * Math.PI) / 180;
              const x1 = 100 + Math.cos(rad) * 26;
              const y1 = 100 + Math.sin(rad) * 26;
              const x2 = 100 + Math.cos(rad) * 30;
              const y2 = 100 + Math.sin(rad) * 30;
              return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c3} strokeWidth="1.2" />;
            })}
          </g>
        ) : (
          <g>
            {/* Loose stone — gem cut */}
            <polygon
              points="100,55 140,90 125,160 75,160 60,90"
              fill={c1}
            />
            <polygon
              points="100,55 140,90 125,160 75,160 60,90"
              fill={`url(#${id})`}
            />
            <polygon points="100,55 100,160 75,160 60,90" fill="#ffffff" opacity="0.18" />
            <polygon points="100,55 140,90 125,100 75,100 60,90" fill="#ffffff" opacity="0.25" />
            <ellipse cx="80" cy="78" rx="6" ry="2" fill="#ffffff" opacity="0.7" />
          </g>
        )}

        {/* Sparkles */}
        <circle cx={sparkle1x} cy={sparkle1y} r="1.8" fill="#ffffff" opacity="0.7" />
        <circle cx={150 + (h >> 8) % 20} cy={45 + (h >> 12) % 25} r="1" fill="#ffffff" opacity="0.6" />
        <circle cx={45 + (h >> 16) % 20} cy={165 - (h >> 18) % 25} r="0.8" fill="#ffffff" opacity="0.5" />

        {/* Vignette */}
        <rect x="0" y="0" width="200" height="200" fill={`url(#${sid})`} opacity="0.18" />
      </svg>
    </div>
  );
}
