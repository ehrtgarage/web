"use client";

import { useEffect, useRef, useState } from "react";

export type LiveryMode = "oem" | "m-stripe";
export type HeadlightMode = "off" | "yellow" | "white";
export type StanceMode = "oem" | "stance";
export type WheelFinish = "silver" | "gold";

interface E30PreviewSvgProps {
  bodyHex: string;
  metallicHex: string;
  livery: LiveryMode;
  headlights: HeadlightMode;
  stance: StanceMode;
  wheelFinish: WheelFinish;
  colorName: string;
  hoodOpen: boolean;
  onToggleHood: () => void;
}

function BbsWheel({
  cx,
  cy,
  finish,
}: {
  cx: number;
  cy: number;
  finish: WheelFinish;
}) {
  const faceFill = finish === "gold" ? "#C59B38" : "#D4D4D8";
  const faceDark = finish === "gold" ? "#8A6719" : "#71717A";
  const spokes = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Tire */}
      <circle r="50" fill="#111111" />
      <circle r="48" fill="none" stroke="#262626" strokeWidth="2" />
      <circle r="39" fill="none" stroke="#1d1d1d" strokeWidth="1.5" />

      {/* Polished Deep-Dish Rim Lip */}
      <circle r="35" fill="url(#chromeLip)" />
      <circle r="32" fill="#18181b" />

      {/* Brake Rotor & Caliper hint behind mesh */}
      <circle r="24" fill="#27272a" />
      <path
        d="M 10 -17 A 20 20 0 0 1 20 5 L 13 6 A 13 13 0 0 0 7 -11 Z"
        fill="#b91c1c"
      />

      {/* BBS Mesh Basketweave Spokes */}
      <g>
        {spokes.map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <line
              x1="-3.5"
              y1="-10"
              x2="4.5"
              y2="-30"
              stroke={faceFill}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <line
              x1="3.5"
              y1="-10"
              x2="-4.5"
              y2="-30"
              stroke={faceDark}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Center Hex Cap & Mini BMW Roundel */}
      <circle r="11.5" fill={faceFill} stroke={faceDark} strokeWidth="1.5" />
      <circle r="6" fill="#0f172a" stroke="#e5e7eb" strokeWidth="0.9" />
      <path d="M 0 0 L 0 -5 A 5 5 0 0 1 5 0 Z" fill="#38bdf8" />
      <path d="M 0 0 L -5 0 A 5 5 0 0 1 0 5 Z" fill="#38bdf8" />
      <path d="M 0 0 L 5 0 A 5 5 0 0 1 0 5 Z" fill="#f8fafc" />
      <path d="M 0 0 L -5 0 A 5 5 0 0 1 0 -5 Z" fill="#f8fafc" />
    </g>
  );
}

export default function E30PreviewSvg({
  bodyHex,
  metallicHex,
  livery,
  headlights,
  stance,
  wheelFinish,
  colorName,
  hoodOpen,
  onToggleHood,
}: E30PreviewSvgProps) {
  const dropY = stance === "stance" ? 9 : 0;
  const [hoodAngle, setHoodAngle] = useState(hoodOpen ? 52 : 0);
  const angleRef = useRef(hoodOpen ? 52 : 0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = hoodOpen ? 52 : 0;

    if (prefersReduced) {
      angleRef.current = target;
      setHoodAngle(target);
      return;
    }

    const startVal = angleRef.current;
    if (Math.abs(target - startVal) < 0.1) return;

    const duration = 520;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - p, 3);
      const next = startVal + (target - startVal) * eased;
      angleRef.current = next;
      setHoodAngle(next);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hoodOpen]);

  // Exact SVG coordinates of mid-hood attachment point as clamshell pivots around (774, 182)
  const rad = (hoodAngle * Math.PI) / 180;
  const dxMid = -94;
  const dyMid = -7;
  const strutX = 774 + dxMid * Math.cos(rad) - dyMid * Math.sin(rad);
  const strutY = 182 + dxMid * Math.sin(rad) + dyMid * Math.cos(rad);
  const bayVisibility = Math.min(1, hoodAngle / 28);

  return (
    <div className="relative w-full h-full min-h-[290px] sm:min-h-[370px] bg-gradient-to-b from-[#171412] via-[#12100e] to-[#0a0908] flex flex-col justify-between overflow-hidden">
      {/* Overhead Garage Tube Lights & Spec Label */}
      <div className="px-4 pt-4 flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-1.5 w-6 m-stripe rounded-full" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest text-garage-sand">
            SIMULATOR E30 M-TECH II · {colorName}
          </span>
        </div>
        <span className="font-mono text-[10px] px-2.5 py-1 rounded-sm bg-black/65 border border-garage-border text-garage-cluster">
          {stance === "stance" ? "CEPER STANCE" : "TINGGI OEM"} · VELG{" "}
          {wheelFinish.toUpperCase()}
        </span>
      </div>

      {/* Main Vector E30 Canvas */}
      <div className="relative w-full flex-1 flex items-center justify-center px-2 sm:px-4">
        <svg
          viewBox="0 0 900 370"
          className="w-full h-auto max-h-[310px] select-none"
          role="img"
          aria-label={`Simulasi BMW E30 M-Tech II warna ${colorName}`}
        >
          <defs>
            {/* Dynamic Metallic Body Paint Gradient */}
            <linearGradient id="e30Paint" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={metallicHex} />
              <stop offset="48%" stopColor={bodyHex} />
              <stop offset="100%" stopColor={bodyHex} stopOpacity="0.92" />
            </linearGradient>

            {/* Clearcoat Gloss Highlight */}
            <linearGradient id="clearcoat" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
              <stop offset="32%" stopColor="#ffffff" stopOpacity="0.06" />
              <stop offset="65%" stopColor="#000000" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0.36" />
            </linearGradient>

            {/* Tinted Classic Cabin Glass */}
            <linearGradient id="cabinGlass" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#323a45" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#12151a" stopOpacity="0.96" />
            </linearGradient>

            {/* Chrome Rim Lip */}
            <linearGradient id="chromeLip" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f4f4f5" />
              <stop offset="45%" stopColor="#a1a1aa" />
              <stop offset="100%" stopColor="#e4e4e7" />
            </linearGradient>

            {/* Headlight Beam Gradients */}
            <linearGradient id="beamYellow" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#facc15" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#f59e0b" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamWhite" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#bae6fd" stopOpacity="0" />
            </linearGradient>

            {/* Clip Path for Main Car Silhouette (for crisp M-Stripes & Sheen) */}
            <clipPath id="e30BodyClip">
              <path d="M 114 252 L 106 232 L 116 205 L 122 172 L 245 166 L 298 112 L 502 112 L 584 166 L 774 182 L 784 216 L 778 242 L 792 260 L 764 275 L 732 275 A 57 57 0 0 0 618 275 L 272 275 A 57 57 0 0 0 158 275 L 122 273 Z" />
            </clipPath>
          </defs>

          {/* Overhead Garage Strip Lights */}
          <rect
            x="170"
            y="24"
            width="230"
            height="4"
            rx="2"
            fill="#f4efe6"
            opacity="0.22"
          />
          <rect
            x="480"
            y="24"
            width="230"
            height="4"
            rx="2"
            fill="#f4efe6"
            opacity="0.22"
          />

          {/* Ground Plane & Undercar Shadow */}
          <line
            x1="40"
            y1="316"
            x2="860"
            y2="316"
            stroke="#2a2621"
            strokeWidth="1.5"
          />
          <ellipse
            cx="448"
            cy="318"
            rx={stance === "stance" ? "358" : "348"}
            ry={stance === "stance" ? "13" : "16"}
            fill="#000000"
            opacity="0.82"
          />

          {/* Headlight Floor Cone (when ON) */}
          {headlights !== "off" && (
            <g transform={`translate(0, ${dropY})`}>
              <polygon
                points="772,198 898,164 898,308 776,216"
                fill={
                  headlights === "yellow"
                    ? "url(#beamYellow)"
                    : "url(#beamWhite)"
                }
              />
            </g>
          )}

          {/* Wheels (Stay grounded on y=265 while body drops on Stance!) */}
          <BbsWheel cx={215} cy={265} finish={wheelFinish} />
          <BbsWheel cx={675} cy={265} finish={wheelFinish} />

          {/* Suspended E30 Body Group */}
          <g
            style={{
              transform: `translateY(${dropY}px)`,
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Inner Dark Wheel Wells */}
            <path d="M 152 276 A 63 63 0 0 1 278 276 Z" fill="#090909" />
            <path d="M 612 276 A 63 63 0 0 1 738 276 Z" fill="#090909" />

            {/* Exhaust Dual Tips */}
            <rect x="96" y="264" width="24" height="7" rx="2" fill="#9ca3af" />
            <rect x="98" y="272" width="22" height="5" rx="2" fill="#6b7280" />

            {/* Main E30 Body Paint Base */}
            <path
              d="M 114 252 L 106 232 L 116 205 L 122 172 L 245 166 L 298 112 L 502 112 L 584 166 L 774 182 L 784 216 L 778 242 L 792 260 L 764 275 L 732 275 A 57 57 0 0 0 618 275 L 272 275 A 57 57 0 0 0 158 275 L 122 273 Z"
              fill="url(#e30Paint)"
              stroke="#1f1d1a"
              strokeWidth="1.5"
            />

            {/* Optional M-Sport Diagonal Tri-Stripe Livery */}
            {livery === "m-stripe" && (
              <g clipPath="url(#e30BodyClip)" opacity="0.92">
                <polygon points="110,275 195,110 225,110 140,275" fill="#008AC9" />
                <polygon points="140,275 225,110 255,110 170,275" fill="#1C3F8C" />
                <polygon points="170,275 255,110 285,110 200,275" fill="#C81E1E" />
              </g>
            )}

            {/* Clearcoat Body Sheen */}
            <path
              d="M 114 252 L 106 232 L 116 205 L 122 172 L 245 166 L 298 112 L 502 112 L 584 166 L 774 182 L 784 216 L 778 242 L 792 260 L 764 275 L 732 275 A 57 57 0 0 0 618 275 L 272 275 A 57 57 0 0 0 158 275 L 122 273 Z"
              fill="url(#clearcoat)"
            />

            {/* BMW Inline-6 (M20/M50) Engine Bay Reveal when Clamshell Hood Opens */}
            <g opacity={bayVisibility}>
              {/* Deep Dark Engine Compartment Cutout */}
              <path
                d="M 586 166 L 598 196 L 758 198 L 772 182 Z"
                fill="#090807"
                stroke="#292524"
                strokeWidth="1.5"
              />
              {/* Warm Under-Hood Worklight Glow */}
              <ellipse
                cx="676"
                cy="168"
                rx="84"
                ry="28"
                fill="#FF922B"
                opacity="0.24"
              />
              {/* Engine Block & Slanted Ribbed Valve Cover (6-Cylinder M20) */}
              <polygon
                points="608,192 616,154 716,158 714,193"
                fill="#27272a"
                stroke="#71717a"
                strokeWidth="1.4"
              />
              <polygon
                points="620,155 628,141 710,146 708,158"
                fill="#d4d4d8"
                stroke="#fafafa"
                strokeWidth="1"
              />
              {/* Cooling Ribs on Valve Cover */}
              <line x1="631" y1="146" x2="702" y2="150" stroke="#52525b" strokeWidth="1.2" />
              <line x1="630" y1="150" x2="701" y2="154" stroke="#52525b" strokeWidth="1.2" />
              {/* 6-Cylinder Aluminum Intake Manifold Runners */}
              {[628, 641, 654, 667, 680, 693].map((rx) => (
                <path
                  key={rx}
                  d={`M ${rx} 162 Q ${rx + 4} 145 ${rx + 10} 164`}
                  fill="none"
                  stroke="#e4e4e7"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              ))}
              {/* Signature Strut Tower Brace (M-Red Bar) */}
              <circle cx="672" cy="182" r="11" fill="#18181b" stroke="#a1a1aa" strokeWidth="1.3" />
              <path
                d="M 616 178 L 660 146 L 688 146 L 672 182"
                fill="none"
                stroke="#E02424"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Front Radiator, Fan Shroud & Upper Coolant Hose */}
              <rect x="734" y="156" width="18" height="34" rx="1.5" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.2" />
              <path
                d="M 710 156 Q 724 150 735 162"
                fill="none"
                stroke="#18181b"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              {/* Telescopic Hood Gas Strut tracking Lifted Clamshell */}
              {hoodAngle > 4 && (
                <line
                  x1="708"
                  y1="184"
                  x2={strutX}
                  y2={strutY}
                  stroke="#d4d4d8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              )}
              {/* Engine Bay Callout Badge */}
              <rect x="614" y="118" width="112" height="18" rx="2" fill="#0c0b0a" fillOpacity="0.88" stroke="#FF6B00" strokeOpacity="0.65" strokeWidth="1" />
              <text
                x="670"
                y="130"
                textAnchor="middle"
                fill="#FF922B"
                fontSize="8.5"
                fontFamily="monospace"
                letterSpacing="1"
              >
                INLINE-6 · M20/M50
              </text>
            </g>

            {/* M-Tech II Rear Wing / Spoiler */}
            <path
              d="M 122 170 L 112 146 L 166 146 L 180 166 Z"
              fill="url(#e30Paint)"
              stroke="#1f1d1a"
              strokeWidth="1.2"
            />
            <line
              x1="115"
              y1="147"
              x2="165"
              y2="147"
              stroke="#ffffff"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            />

            {/* Side Window Area with Signature BMW Hofmeister Kink */}
            <path
              d="M 272 162 L 306 121 L 494 121 L 566 164 Z"
              fill="url(#cabinGlass)"
              stroke="#111111"
              strokeWidth="2.5"
            />
            {/* B-Pillar & Quarter Window Bar */}
            <polygon points="402,120 416,120 416,164 402,164" fill="#141414" />
            <polygon points="315,121 322,121 304,163 297,163" fill="#141414" />
            {/* Subtle Glass Reflection */}
            <polygon
              points="422,124 470,124 446,160 420,160"
              fill="#ffffff"
              opacity="0.08"
            />

            {/* Door Cut Lines & Handle */}
            <path
              d="M 328 166 L 328 248 L 548 248 L 562 166"
              fill="none"
              stroke="#000000"
              strokeOpacity="0.35"
              strokeWidth="1.3"
            />
            <rect
              x="355"
              y="188"
              width="24"
              height="6"
              rx="2"
              fill="#171717"
            />

            {/* M-Tech II Door Cladding Line & Side Skirt */}
            <path
              d="M 278 248 L 612 248 L 606 273 L 284 273 Z"
              fill="none"
              stroke="#000000"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />

            {/* Classic E30 Black Beltline Bumper Trim */}
            <rect x="115" y="196" width="14" height="10" rx="1" fill="#171717" />
            <rect x="275" y="198" width="335" height="6" rx="1" fill="#171717" />
            <rect x="742" y="198" width="39" height="8" rx="1" fill="#171717" />

            {/* Side Mirror */}
            <path
              d="M 526 164 L 538 148 L 562 150 L 560 165 Z"
              fill="url(#e30Paint)"
              stroke="#1a1a1a"
              strokeWidth="1.3"
            />

            {/* Front Lower Air Dam Vent Cutouts (M-Tech II) */}
            <path
              d="M 744 238 L 784 238 L 778 262 L 744 262 Z"
              fill="#111111"
            />
            <rect x="752" y="218" width="16" height="7" rx="1.5" fill="#f59e0b" />

            {/* Tail Light (Red / Amber / Reverse) */}
            <rect x="116" y="177" width="10" height="18" rx="1" fill="#dc2626" />
            <rect x="116" y="177" width="10" height="6" rx="1" fill="#f59e0b" />

            {/* Front Grille & Round Headlight Lens */}
            <path
              d="M 772 183 L 783 185 L 785 204 L 774 205 Z"
              fill="#18181b"
            />
            <ellipse
              cx="774"
              cy="195"
              rx="6"
              ry="10"
              fill={
                headlights === "yellow"
                  ? "#fde047"
                  : headlights === "white"
                  ? "#f8fafc"
                  : "#52525b"
              }
              stroke="#d4d4d8"
              strokeWidth="1"
            />
            {headlights !== "off" && (
              <ellipse
                cx="776"
                cy="195"
                rx="10"
                ry="14"
                fill={headlights === "yellow" ? "#facc15" : "#e0f2fe"}
                opacity="0.45"
              />
            )}

            {/* Wheel Arch Flare Lips */}
            <path
              d="M 154 274 A 61 61 0 0 1 276 274"
              fill="none"
              stroke="#000000"
              strokeOpacity="0.4"
              strokeWidth="3"
            />
            <path
              d="M 614 274 A 61 61 0 0 1 736 274"
              fill="none"
              stroke="#000000"
              strokeOpacity="0.4"
              strokeWidth="3"
            />

            {/* Signature Forward-Hinged BMW E30 Clamshell Hood (Native SVG Rotate) */}
            <g
              onClick={onToggleHood}
              role="button"
              tabIndex={0}
              aria-label={
                hoodOpen
                  ? "Tutup kap mesin BMW E30"
                  : "Buka kap mesin terbalik BMW E30"
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onToggleHood();
                }
              }}
              transform={`rotate(${hoodAngle.toFixed(2)} 774 182)`}
              className="cursor-pointer focus:outline-none"
            >
              {/* Painted Hood Outer Skin + Sculpted Under-Lip */}
              <path
                d="M 584 166 L 684 170 L 774 182 L 774 190 L 680 183 L 589 178 Z"
                fill="url(#e30Paint)"
                stroke="#181614"
                strokeWidth="1.5"
              />
              {/* Under-Hood Structural Sound-Deadening Pad & Ribbing */}
              <path
                d="M 594 175 L 682 181 L 766 187 L 764 191 L 594 181 Z"
                fill="#1c1917"
                opacity={bayVisibility}
              />
              {/* Gloss Highlight along Hood Crest */}
              <line
                x1="588"
                y1="166"
                x2="770"
                y2="181"
                stroke="#ffffff"
                strokeOpacity="0.45"
                strokeWidth="1.6"
              />
            </g>

            {/* Front Nose Clamshell Hinge Pivot Indicator */}
            <circle
              cx="774"
              cy="182"
              r={hoodOpen ? "3" : "2"}
              fill={hoodOpen ? "#FF6B00" : "#52525b"}
            />
          </g>
        </svg>
      </div>

      {/* Bottom Interactive Hint Strip */}
      <div className="px-4 pb-3.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-garage-muted">
        <span>
          MODE: {livery === "m-stripe" ? "LIVERY M-SPORT" : "POLOS OEM"} ·
          LAMPU:{" "}
          {headlights === "yellow"
            ? "KUNING KLASIK"
            : headlights === "white"
            ? "PUTIH TERANG"
            : "MATI"}{" "}
          · KAP: {hoodOpen ? "TERBUKA (CLAMSHELL)" : "TERTUTUP"}
        </span>
        <button
          type="button"
          onClick={onToggleHood}
          className="text-garage-cluster-soft hover:text-garage-cluster underline-offset-2 hover:underline transition-colors"
        >
          {hoodOpen ? "Tutup kap mesin" : "Klik kap mesin untuk buka ke depan"}
        </button>
      </div>
    </div>
  );
}
