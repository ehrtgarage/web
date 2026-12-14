"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlt: string;
  afterAlt: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  beforeAlt,
  afterAlt,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, raw)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full aspect-[4/3] sm:aspect-[16/10] max-h-[540px] rounded-sm overflow-hidden border border-garage-border bg-black select-none touch-none cursor-ew-resize group"
      >
        {/* AFTER (Full Base Layer) */}
        <Image
          src={afterSrc}
          alt={afterAlt}
          fill
          className="object-cover object-[50%_62%] pointer-events-none"
        />

        {/* BEFORE (Clipped Left Layer via clip-path so image proportions never distort) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={beforeSrc}
            alt={beforeAlt}
            fill
            className="object-cover object-[50%_62%]"
          />
          <div className="absolute inset-0 bg-black/15" />
        </div>

        {/* Labels — stacked opposite corners on mobile so long titles never collide */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 sm:top-3 sm:left-3 z-10 max-w-[75%] sm:max-w-none">
          <span className="inline-block font-mono text-[10px] sm:text-xs uppercase tracking-wider bg-black/85 border border-garage-border text-garage-sand px-2.5 py-1 rounded-sm">
            {beforeLabel}
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-2.5 right-2.5 sm:top-3 sm:bottom-auto sm:right-3 z-10 max-w-[75%] sm:max-w-none text-right">
          <span className="inline-block font-mono text-[10px] sm:text-xs uppercase tracking-wider bg-garage-red/92 border border-white/20 text-white px-2.5 py-1 rounded-sm">
            {afterLabel}
          </span>
        </div>

        {/* Vertical Divider Line + Handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-20 w-[2px] bg-garage-cream shadow-[0_0_12px_rgba(0,0,0,0.9)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-garage-bg border-2 border-garage-cluster text-garage-cluster flex items-center justify-center shadow-[0_0_16px_rgba(255,107,0,0.45)] group-hover:scale-110 transition-transform">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Accessible Slider Bar & Helper */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-garage-muted">
        <span className="font-mono">
          Geser garis ke kiri/kanan untuk melihat proses pengerjaan bahan hingga hasil akhir.
        </span>
        <input
          type="range"
          min={4}
          max={96}
          value={Math.round(position)}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Perbandingan sebelum dan sesudah pengerjaan"
          className="w-full sm:w-44 accent-[#FF6B00] cursor-pointer"
        />
      </div>
    </div>
  );
}
