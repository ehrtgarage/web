"use client";

interface E30AnalogTachometerProps {
  rpm: number; // 0 to 7000
  lightsOn: boolean;
  cranking: boolean;
}

const MAJOR_MARKS = [0, 1, 2, 3, 4, 5, 6, 7];
const SUB_MARKS = [
  0.25, 0.5, 0.75, 1.25, 1.5, 1.75, 2.25, 2.5, 2.75, 3.25, 3.5, 3.75, 4.25, 4.5,
  4.75, 5.25, 5.5, 5.75, 6.25, 6.5, 6.75,
];

// Classic 250-degree BMW E30 sweep (-125deg to +125deg around 12 o'clock)
function rpmToAngle(rpm: number): number {
  const clamped = Math.max(0, Math.min(7000, rpm));
  return -125 + (clamped / 7000) * 250;
}

function polarToXY(cx: number, cy: number, r: number, angleFromTopDeg: number) {
  const rad = ((angleFromTopDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

export default function E30AnalogTachometer({
  rpm,
  lightsOn,
  cranking,
}: E30AnalogTachometerProps) {
  const cx = 140;
  const cy = 108;
  const needleAngle = rpmToAngle(rpm);

  const labelColor = lightsOn ? "#FF922B" : "#78716C";
  const minorTickColor = lightsOn ? "#FF6B00" : "#44403C";

  // Redline arc 6000..7000 RPM
  const rStart = rpmToAngle(6000);
  const rEnd = rpmToAngle(7000);
  const rp1 = polarToXY(cx, cy, 78, rStart);
  const rp2 = polarToXY(cx, cy, 78, rEnd);

  // Amber illuminated perimeter arc up to current RPM
  const curAngle = rpmToAngle(rpm);
  const ap1 = polarToXY(cx, cy, 81, -125);
  const ap2 = polarToXY(cx, cy, 81, curAngle);
  const largeArc = curAngle - -125 > 180 ? 1 : 0;

  return (
    <div className="w-full bg-[#0a0908] border border-garage-border rounded-sm p-2.5 relative overflow-hidden">
      {/* Top micro M-stripe matching site header */}
      <div className="absolute top-0 inset-x-0 h-[2px] m-stripe opacity-80" />

      {/* Warm tungsten edge-lit cluster glow */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          lightsOn ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(255,107,0,0.2) 0%, rgba(200,30,30,0.06) 45%, transparent 74%)",
        }}
      />

      <svg
        viewBox="0 0 280 206"
        className="w-full max-w-[258px] mx-auto block select-none relative z-10"
        role="img"
        aria-label={`Takometer BMW E30 ${Math.round(rpm)} RPM`}
      >
        <defs>
          {/* Brushed Gunmetal VDO Bezel */}
          <linearGradient id="vdoBezel" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#44403C" />
            <stop offset="45%" stopColor="#1C1917" />
            <stop offset="100%" stopColor="#3F3A35" />
          </linearGradient>

          {/* Recessed Matte Dial Face */}
          <radialGradient id="dialFace" cx="50%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#171412" />
            <stop offset="75%" stopColor="#0C0B0A" />
            <stop offset="100%" stopColor="#070606" />
          </radialGradient>

          {/* Subtle Glass Specular Reflection */}
          <linearGradient id="glassGlare" x1="0%" y1="0%" x2="80%" y2="85%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <filter id="amberGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Beveled Instrument Pod */}
        <circle
          cx={cx}
          cy={cy}
          r="95"
          fill="url(#vdoBezel)"
          stroke={lightsOn ? "#7c3f16" : "#262320"}
          strokeWidth="1.5"
        />
        <circle
          cx={cx}
          cy={cy}
          r="89"
          fill="url(#dialFace)"
          stroke="#050505"
          strokeWidth="2"
        />

        {/* Subtle Inner Ring */}
        <circle
          cx={cx}
          cy={cy}
          r="84"
          fill="none"
          stroke={lightsOn ? "rgba(255,107,0,0.22)" : "#1c1917"}
          strokeWidth="1"
        />

        {/* Active Amber Trail Arc up to current RPM */}
        {lightsOn && rpm > 80 && (
          <path
            d={`M ${ap1.x} ${ap1.y} A 81 81 0 ${largeArc} 1 ${ap2.x} ${ap2.y}`}
            fill="none"
            stroke={rpm >= 5800 ? "#E02424" : "#FF6B00"}
            strokeWidth="2.5"
            strokeOpacity="0.75"
            filter="url(#amberGlow)"
          />
        )}

        {/* Classic Redline Zone (6000..7000 RPM) */}
        <path
          d={`M ${rp1.x} ${rp1.y} A 78 78 0 0 1 ${rp2.x} ${rp2.y}`}
          fill="none"
          stroke={lightsOn ? "#E02424" : "#7F1D1D"}
          strokeWidth="5"
        />

        {/* Fine Sub-Ticks */}
        {SUB_MARKS.map((val) => {
          const ang = rpmToAngle(val * 1000);
          const isHalf = val % 1 === 0.5;
          const pOut = polarToXY(cx, cy, 80, ang);
          const pIn = polarToXY(cx, cy, isHalf ? 72 : 75, ang);
          const isRed = val >= 6;
          return (
            <line
              key={val}
              x1={pIn.x}
              y1={pIn.y}
              x2={pOut.x}
              y2={pOut.y}
              stroke={isRed ? "#dc2626" : minorTickColor}
              strokeWidth={isHalf ? "1.5" : "1"}
              opacity={isHalf ? "0.95" : "0.6"}
            />
          );
        })}

        {/* Major RPM Ticks & Numbers (0..7) */}
        {MAJOR_MARKS.map((val) => {
          const ang = rpmToAngle(val * 1000);
          const pOut = polarToXY(cx, cy, 81, ang);
          const pIn = polarToXY(cx, cy, 68, ang);
          const pTxt = polarToXY(cx, cy, 55, ang);
          const isRed = val >= 6;
          return (
            <g key={val}>
              <line
                x1={pIn.x}
                y1={pIn.y}
                x2={pOut.x}
                y2={pOut.y}
                stroke={isRed ? "#ef4444" : labelColor}
                strokeWidth="2.4"
              />
              <text
                x={pTxt.x}
                y={pTxt.y + 4.5}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="monospace"
                fill={isRed ? (lightsOn ? "#f87171" : "#991b1b") : labelColor}
              >
                {val}
              </text>
            </g>
          );
        })}

        {/* Upper Dial Markings + M-Stripe Badge */}
        <text
          x={cx}
          y={cy - 26}
          textAnchor="middle"
          fontSize="7.5"
          fontFamily="monospace"
          letterSpacing="1.2"
          fill={lightsOn ? "#ff922b" : "#57534e"}
        >
          1/min × 1000
        </text>
        <text
          x={cx}
          y={cy + 27}
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fontFamily="monospace"
          letterSpacing="1.8"
          fill={lightsOn ? "#F4EFE6" : "#57534E"}
        >
          EHRT · E30
        </text>
        {/* Tiny M-Tricolor Strip inside Dial */}
        <g transform={`translate(${cx - 15}, ${cy + 32})`}>
          <rect x="0" y="0" width="10" height="2.2" fill="#008AC9" />
          <rect x="10" y="0" width="10" height="2.2" fill="#1C3F8C" />
          <rect x="20" y="0" width="10" height="2.2" fill="#E11D48" />
        </g>

        {/* Authentic E30 Service Interval (SI) LED Bar at Bottom of Dial */}
        <g transform={`translate(${cx - 33}, ${cy + 50})`}>
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={i * 10}
              y="0"
              width="7"
              height="4"
              rx="0.7"
              fill={
                lightsOn
                  ? "#22c55e"
                  : "#1c1917"
              }
              opacity={lightsOn ? 0.9 : 0.7}
            />
          ))}
          <rect
            x="50"
            y="0"
            width="7"
            height="4"
            rx="0.7"
            fill={cranking ? "#f59e0b" : lightsOn ? "#451a03" : "#1c1917"}
          />
          <rect
            x="60"
            y="0"
            width="7"
            height="4"
            rx="0.7"
            fill={cranking || rpm >= 5800 ? "#ef4444" : lightsOn ? "#450a0a" : "#1c1917"}
          />
        </g>
        <text
          x={cx}
          y={cy + 63}
          textAnchor="middle"
          fontSize="6"
          fontFamily="monospace"
          letterSpacing="1.4"
          fill={lightsOn ? "#9A9184" : "#44403C"}
        >
          INSPECTION
        </text>

        {/* Precision Luminous Needle */}
        <g
          style={{
            transform: `rotate(${needleAngle}deg)`,
            transformOrigin: `${cx}px ${cy}px`,
            transition: cranking
              ? "transform 60ms linear"
              : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          filter={lightsOn ? "url(#amberGlow)" : undefined}
        >
          {/* Counterweight Tail */}
          <polygon
            points={`${cx - 3},${cy} ${cx + 3},${cy} ${cx + 2},${cy + 16} ${cx - 2},${cy + 16}`}
            fill="#1f1d1b"
          />
          {/* Main Orange-Red Pointer */}
          <polygon
            points={`${cx - 2.6},${cy + 3} ${cx + 2.6},${cy + 3} ${cx + 0.7},${
              cy - 72
            } ${cx - 0.7},${cy - 72}`}
            fill={lightsOn ? "#FF5500" : "#B91C1C"}
          />
          {/* Bright Spine */}
          <line
            x1={cx}
            y1={cy - 2}
            x2={cx}
            y2={cy - 70}
            stroke={lightsOn ? "#FFB067" : "#DC2626"}
            strokeWidth="0.9"
          />
        </g>

        {/* Brushed Center Hub Cap */}
        <circle
          cx={cx}
          cy={cy}
          r="9"
          fill="#18181b"
          stroke={lightsOn ? "#FF6B00" : "#3f3f46"}
          strokeWidth="1.6"
        />
        <circle cx={cx} cy={cy} r="4" fill="#27272a" />

        {/* Subtle Curved Glass Reflection */}
        <path
          d={`M ${cx - 72} ${cy - 34} A 82 82 0 0 1 ${cx + 58} ${cy - 58} A 95 95 0 0 0 ${cx - 72} ${cy - 34} Z`}
          fill="url(#glassGlare)"
        />
      </svg>

      {/* Bottom E30 Telltale Strip & Digital Readout */}
      <div className="mt-1.5 flex items-center justify-between px-2.5 pt-2 border-t border-garage-border/70 font-mono text-[9px] tracking-widest uppercase relative z-10">
        <div className="flex items-center gap-3">
          <span
            className={`inline-flex items-center gap-1 transition-colors ${
              cranking ? "text-red-400" : "text-garage-muted/60"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                cranking
                  ? "bg-red-500 shadow-[0_0_6px_#ef4444]"
                  : "bg-garage-border"
              }`}
            />
            OIL
          </span>
          <span
            className={`inline-flex items-center gap-1 transition-colors ${
              cranking ? "text-red-400" : "text-garage-muted/60"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                cranking
                  ? "bg-red-500 shadow-[0_0_6px_#ef4444]"
                  : "bg-garage-border"
              }`}
            />
            BATT
          </span>
          <span
            className={`inline-flex items-center gap-1 transition-colors ${
              lightsOn ? "text-emerald-400" : "text-garage-muted/60"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                lightsOn
                  ? "bg-emerald-400 shadow-[0_0_6px_#34d399]"
                  : "bg-garage-border"
              }`}
            />
            LAMPU
          </span>
        </div>

        <span
          className={`tabular-nums font-semibold ${
            lightsOn ? "text-garage-cluster-soft" : "text-garage-muted"
          }`}
        >
          {Math.round(rpm)} RPM
        </span>
      </div>
    </div>
  );
}
