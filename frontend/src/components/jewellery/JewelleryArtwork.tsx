import { useId } from "react";
import type { ArtworkKind, JewelleryItem, MetalFinish } from "../../types/jewellery";

interface JewelleryArtworkProps {
  artwork: ArtworkKind;
  metal: MetalFinish;
  gemTone: JewelleryItem["gemTone"];
  className?: string;
}

const METAL_STOPS: Record<MetalFinish, { light: string; mid: string; dark: string }> = {
  "18K Rose Gold": { light: "#fce0d2", mid: "#e09f87", dark: "#b66b52" },
  "18K Yellow Gold": { light: "#fdf0b8", mid: "#d9b043", dark: "#9e7315" },
  "22K Heritage Gold": { light: "#ffe993", mid: "#d4a223", dark: "#8c6109" },
  Platinum: { light: "#f8fafc", mid: "#cbd5e1", dark: "#78859b" },
};

const GEM_STOPS: Record<
  JewelleryItem["gemTone"],
  { highlight: string; main: string; deep: string }
> = {
  pink: { highlight: "#fce7f3", main: "#f472b6", deep: "#be185d" },
  purple: { highlight: "#f3e8ff", main: "#a855f7", deep: "#6b21a8" },
  blue: { highlight: "#dbeafe", main: "#3b82f6", deep: "#1e40af" },
  diamond: { highlight: "#ffffff", main: "#e2e8f0", deep: "#94a3b8" },
  pearl: { highlight: "#fffdf9", main: "#f8e9e4", deep: "#d6c2bc" },
};

export default function JewelleryArtwork({
  artwork,
  metal,
  gemTone,
  className = "h-44 w-44",
}: JewelleryArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const metalGradId = `metal-${uid}`;
  const gemGradId = `gem-${uid}`;
  const goldTrimId = `gold-${uid}`;
  const glowId = `glow-${uid}`;

  const m = METAL_STOPS[metal];
  const g = GEM_STOPS[gemTone];

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={metalGradId} x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={m.light} />
          <stop offset="48%" stopColor={m.mid} />
          <stop offset="100%" stopColor={m.dark} />
        </linearGradient>
        <linearGradient id={goldTrimId} x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fdf0b8" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#9e7315" />
        </linearGradient>
        <radialGradient id={gemGradId} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor={g.highlight} />
          <stop offset="52%" stopColor={g.main} />
          <stop offset="100%" stopColor={g.deep} />
        </radialGradient>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={g.main} stopOpacity="0.22" />
          <stop offset="70%" stopColor="#d4af37" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Studio radiance */}
      <circle cx="100" cy="104" r="78" fill={`url(#${glowId})`} />

      {/* Sparkle stars */}
      <path d="M36 48 L38.5 54 L44.5 56.5 L38.5 59 L36 65 L33.5 59 L27.5 56.5 L33.5 54 Z" fill="#d4af37" opacity="0.7" />
      <path d="M164 42 L165.8 46.2 L170 48 L165.8 49.8 L164 54 L162.2 49.8 L158 48 L162.2 46.2 Z" fill={g.main} opacity="0.7" />
      <circle cx="154" cy="148" r="2.2" fill="#d4af37" opacity="0.6" />

      {artwork === "solitaire-ring" && (
        <g>
          {/* Band */}
          <ellipse cx="100" cy="122" rx="46" ry="42" stroke={`url(#${metalGradId})`} strokeWidth="13" />
          <ellipse cx="100" cy="122" rx="46" ry="42" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
          {/* Pavé stones on shoulders */}
          <circle cx="62" cy="100" r="2.6" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="0.8" />
          <circle cx="68" cy="92" r="2.8" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="0.8" />
          <circle cx="138" cy="100" r="2.6" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="0.8" />
          <circle cx="132" cy="92" r="2.8" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="0.8" />
          {/* Prongs */}
          <path d="M84 78 L90 92 M116 78 L110 92" stroke={`url(#${metalGradId})`} strokeWidth="4" strokeLinecap="round" />
          {/* Oval Gemstone */}
          <ellipse cx="100" cy="64" rx="22" ry="26" fill={`url(#${gemGradId})`} stroke={`url(#${metalGradId})`} strokeWidth="2.5" />
          <polygon points="100,44 114,58 110,78 90,78 86,58" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.75" />
          <line x1="100" y1="38" x2="100" y2="90" stroke="#ffffff" strokeWidth="1" opacity="0.45" />
          <ellipse cx="93" cy="54" rx="5" ry="3" fill="#ffffff" opacity="0.7" transform="rotate(-24 93 54)" />
        </g>
      )}

      {artwork === "halo-ring" && (
        <g>
          <ellipse cx="100" cy="126" rx="45" ry="38" stroke={`url(#${metalGradId})`} strokeWidth="12" />
          <ellipse cx="100" cy="126" rx="45" ry="38" stroke="#ffffff" strokeWidth="1.8" opacity="0.4" />
          {/* Halo frame */}
          <rect x="73" y="42" width="54" height="54" rx="18" fill={`url(#${metalGradId})`} />
          {/* Halo micro diamonds */}
          {[
            [82, 47], [94, 45], [106, 45], [118, 47],
            [122, 59], [122, 71], [122, 83],
            [118, 91], [106, 93], [94, 93], [82, 91],
            [78, 83], [78, 71], [78, 59],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.6" fill="#ffffff" />
          ))}
          {/* Center Cushion Gem */}
          <rect x="82" y="51" width="36" height="36" rx="11" fill={`url(#${gemGradId})`} stroke="#ffffff" strokeWidth="1.2" />
          <rect x="89" y="58" width="22" height="22" rx="6" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.7" />
          <ellipse cx="92" cy="60" rx="5" ry="3" fill="#ffffff" opacity="0.7" transform="rotate(-20 92 60)" />
        </g>
      )}

      {artwork === "eternity-band" && (
        <g>
          <ellipse cx="100" cy="108" rx="52" ry="40" stroke={`url(#${metalGradId})`} strokeWidth="16" />
          <ellipse cx="100" cy="108" rx="52" ry="40" stroke={`url(#${goldTrimId})`} strokeWidth="1.8" opacity="0.8" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 100 + Math.cos(rad) * 52;
            const cy = 108 + Math.sin(rad) * 40;
            return (
              <g key={idx}>
                <polygon
                  points={`${cx},${cy - 6} ${cx + 5},${cy} ${cx},${cy + 6} ${cx - 5},${cy}`}
                  fill={`url(#${gemGradId})`}
                  stroke={`url(#${metalGradId})`}
                  strokeWidth="1.2"
                />
                <circle cx={cx - 1.2} cy={cy - 1.5} r="1.4" fill="#ffffff" opacity="0.85" />
              </g>
            );
          })}
        </g>
      )}

      {artwork === "pearl-necklace" && (
        <g>
          <path
            d="M42 46 C48 118, 72 152, 100 154 C128 152, 152 118, 158 46"
            stroke={`url(#${metalGradId})`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {[
            [47, 64, 6.5],
            [52, 83, 7],
            [59, 102, 7.5],
            [68, 120, 8],
            [80, 136, 8.5],
            [93, 146, 9.2],
            [107, 146, 9.2],
            [120, 136, 8.5],
            [132, 120, 8],
            [141, 102, 7.5],
            [148, 83, 7],
            [153, 64, 6.5],
          ].map(([cx, cy, r], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r={r} fill={`url(#${gemGradId})`} stroke={`url(#${goldTrimId})`} strokeWidth="1.1" />
              <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.28} fill="#ffffff" opacity="0.9" />
            </g>
          ))}
          {/* Center drop diamond */}
          <polygon points="100,154 108,167 100,180 92,167" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="1.8" />
        </g>
      )}

      {artwork === "pendant-necklace" && (
        <g>
          <path d="M46 34 L100 104 L154 34" stroke={`url(#${metalGradId})`} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="100" cy="105" r="5" stroke={`url(#${metalGradId})`} strokeWidth="2.5" fill="none" />
          {/* Medallion ring */}
          <circle cx="100" cy="136" r="28" fill={`url(#${metalGradId})`} stroke={`url(#${goldTrimId})`} strokeWidth="2" />
          <circle cx="100" cy="136" r="21" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.65" strokeDasharray="3 3" />
          <polygon points="100,117 115,136 100,155 85,136" fill={`url(#${gemGradId})`} stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="96" cy="130" r="2.6" fill="#ffffff" opacity="0.8" />
        </g>
      )}

      {artwork === "choker-set" && (
        <g>
          <path
            d="M36 52 C48 106, 74 126, 100 126 C126 126, 152 106, 164 52"
            stroke={`url(#${metalGradId})`}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M42 54 C52 100, 76 118, 100 118 C124 118, 148 100, 158 54"
            stroke="#ffffff"
            strokeWidth="2"
            strokeDasharray="4 6"
            opacity="0.8"
          />
          {[62, 81, 100, 119, 138].map((x, idx) => {
            const y = idx === 2 ? 132 : idx === 1 || idx === 3 ? 127 : 114;
            return (
              <g key={idx}>
                <polygon
                  points={`${x},${y - 7} ${x + 6},${y} ${x},${y + 9} ${x - 6},${y}`}
                  fill={`url(#${gemGradId})`}
                  stroke={`url(#${metalGradId})`}
                  strokeWidth="1.6"
                />
                <circle cx={x} cy={y + 16} r="4.2" fill="#fff8f4" stroke={`url(#${goldTrimId})`} strokeWidth="1" />
              </g>
            );
          })}
        </g>
      )}

      {artwork === "drop-earrings" && (
        <g>
          {[68, 132].map((cx, idx) => (
            <g key={idx}>
              <circle cx={cx} cy="54" r="9" fill={`url(#${gemGradId})`} stroke={`url(#${metalGradId})`} strokeWidth="2.5" />
              <line x1={cx} y1="63" x2={cx} y2="78" stroke={`url(#${metalGradId})`} strokeWidth="2.5" />
              <polygon
                points={`${cx},78 ${cx + 10},92 ${cx},106 ${cx - 10},92`}
                fill="#ffffff"
                stroke={`url(#${metalGradId})`}
                strokeWidth="2.2"
              />
              <line x1={cx} y1="106" x2={cx} y2="118" stroke={`url(#${metalGradId})`} strokeWidth="2.5" />
              <path
                d={`M${cx} 116 C${cx + 16} 134, ${cx + 15} 158, ${cx} 162 C${cx - 15} 158, ${cx - 16} 134, ${cx} 116 Z`}
                fill={`url(#${gemGradId})`}
                stroke={`url(#${metalGradId})`}
                strokeWidth="3"
              />
              <ellipse cx={cx - 4} cy="134" rx="3" ry="6" fill="#ffffff" opacity="0.65" />
            </g>
          ))}
        </g>
      )}

      {artwork === "stud-earrings" && (
        <g>
          {[66, 134].map((cx, idx) => (
            <g key={idx}>
              <circle cx={cx} cy="100" r="27" fill={`url(#${metalGradId})`} />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={i}
                    cx={cx + Math.cos(rad) * 21}
                    cy={100 + Math.sin(rad) * 21}
                    r="3.2"
                    fill="#ffffff"
                  />
                );
              })}
              <circle cx={cx} cy="100" r="14" fill={`url(#${gemGradId})`} stroke="#ffffff" strokeWidth="1.4" />
              <circle cx={cx - 4} cy="95" r="3.4" fill="#ffffff" opacity="0.75" />
            </g>
          ))}
        </g>
      )}

      {artwork === "hoop-earrings" && (
        <g>
          {[68, 132].map((cx, idx) => (
            <g key={idx}>
              <ellipse cx={cx} cy="104" rx="24" ry="38" stroke={`url(#${metalGradId})`} strokeWidth="10" />
              {[40, 75, 110, 145, 215, 250].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={i}
                    cx={cx + Math.cos(rad) * 24}
                    cy={104 + Math.sin(rad) * 38}
                    r="3.2"
                    fill={i % 2 === 0 ? `url(#${gemGradId})` : "#ffffff"}
                    stroke={`url(#${goldTrimId})`}
                    strokeWidth="0.7"
                  />
                );
              })}
            </g>
          ))}
        </g>
      )}

      {artwork === "tennis-bracelet" && (
        <g>
          <ellipse cx="100" cy="104" rx="60" ry="38" stroke={`url(#${metalGradId})`} strokeWidth="14" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const rad = ((idx * 22.5) * Math.PI) / 180;
            const cx = 100 + Math.cos(rad) * 60;
            const cy = 104 + Math.sin(rad) * 38;
            return (
              <g key={idx}>
                <rect
                  x={cx - 5}
                  y={cy - 5}
                  width="10"
                  height="10"
                  rx="3"
                  fill={`url(#${gemGradId})`}
                  stroke={`url(#${goldTrimId})`}
                  strokeWidth="1.3"
                />
                <circle cx={cx - 1.4} cy={cy - 1.4} r="1.5" fill="#ffffff" />
              </g>
            );
          })}
        </g>
      )}

      {artwork === "celestial-bangle" && (
        <g>
          <ellipse cx="100" cy="106" rx="58" ry="40" stroke={`url(#${metalGradId})`} strokeWidth="18" />
          <ellipse cx="100" cy="106" rx="58" ry="40" stroke="#ffffff" strokeWidth="1.6" opacity="0.45" />
          {/* Starburst inlays */}
          {[
            [62, 134],
            [100, 146],
            [138, 134],
            [100, 66],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <path
                d={`M${cx} ${cy - 7} L${cx + 2} ${cy - 2} L${cx + 7} ${cy} L${cx + 2} ${cy + 2} L${cx} ${cy + 7} L${cx - 2} ${cy + 2} L${cx - 7} ${cy} L${cx - 2} ${cy - 2} Z`}
                fill="#ffffff"
                stroke="#8c6109"
                strokeWidth="0.6"
              />
            </g>
          ))}
        </g>
      )}

      {artwork === "bridal-tiara" && (
        <g>
          <path
            d="M32 132 C56 112, 144 112, 168 132"
            stroke={`url(#${metalGradId})`}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M44 126 L60 88 L76 116 L100 58 L124 116 L140 88 L156 126"
            stroke={`url(#${metalGradId})`}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon points="100,46 110,64 100,82 90,64" fill={`url(#${gemGradId})`} stroke={`url(#${goldTrimId})`} strokeWidth="1.8" />
          <polygon points="60,78 67,90 60,102 53,90" fill={`url(#${gemGradId})`} stroke={`url(#${goldTrimId})`} strokeWidth="1.5" />
          <polygon points="140,78 147,90 140,102 133,90" fill={`url(#${gemGradId})`} stroke={`url(#${goldTrimId})`} strokeWidth="1.5" />
          <circle cx="76" cy="116" r="4" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="1.2" />
          <circle cx="124" cy="116" r="4" fill="#ffffff" stroke={`url(#${goldTrimId})`} strokeWidth="1.2" />
        </g>
      )}
    </svg>
  );
}
