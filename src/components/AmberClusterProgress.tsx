"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronUp, KeyRound, X } from "lucide-react";
import { playStarterSound, preloadStarterSound } from "@/lib/starterSound";

interface ClusterStage {
  gear: string;
  label: string;
  targetId: string;
}

const STAGES: ClusterStage[] = [
  { gear: "N", label: "BERANDA", targetId: "top" },
  { gear: "1", label: "SPESIALISASI", targetId: "spesialisasi" },
  { gear: "2", label: "BEDAH & WARNA", targetId: "paint-studio" },
  { gear: "3", label: "PANDUAN & TIM", targetId: "chassis-guide" },
  { gear: "4", label: "LAYANAN & GALERI", targetId: "layanan" },
  { gear: "5", label: "FAQ & LOKASI", targetId: "lokasi" },
];

const OBSERVED_SECTIONS: Array<{ id: string; gear: string }> = [
  { id: "top", gear: "N" },
  { id: "spesialisasi", gear: "1" },
  { id: "build-anatomy", gear: "2" },
  { id: "paint-studio", gear: "2" },
  { id: "chassis-guide", gear: "3" },
  { id: "tentang", gear: "3" },
  { id: "layanan", gear: "4" },
  { id: "galeri", gear: "4" },
  { id: "faq", gear: "5" },
  { id: "lokasi", gear: "5" },
];

function polarXY(cx: number, cy: number, r: number, degFromTop: number) {
  const rad = ((degFromTop - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function MiniAnalogDial({ ratio }: { ratio: number }) {
  const cx = 22;
  const cy = 22;
  const r = 16;
  const startDeg = -125;
  const curDeg = startDeg + Math.max(0, Math.min(1, ratio)) * 250;
  const pStart = polarXY(cx, cy, r, startDeg);
  const pCur = polarXY(cx, cy, r, curDeg);
  const pRed1 = polarXY(cx, cy, r, 75);
  const pRed2 = polarXY(cx, cy, r, 125);
  const largeArc = curDeg - startDeg > 180 ? 1 : 0;
  const isRed = ratio >= 0.78;

  return (
    <svg viewBox="0 0 44 44" className="w-10 h-10 shrink-0 select-none">
      <circle
        cx={cx}
        cy={cy}
        r="20"
        fill="#0b0a09"
        stroke="#38322c"
        strokeWidth="1.5"
      />
      {/* Redline zone */}
      <path
        d={`M ${pRed1.x} ${pRed1.y} A ${r} ${r} 0 0 1 ${pRed2.x} ${pRed2.y}`}
        fill="none"
        stroke="#991b1b"
        strokeWidth="2.5"
      />
      {/* Active RPM Sweep Arc */}
      {ratio > 0.02 && (
        <path
          d={`M ${pStart.x} ${pStart.y} A ${r} ${r} 0 ${largeArc} 1 ${pCur.x} ${pCur.y}`}
          fill="none"
          stroke={isRed ? "#E02424" : "#FF6B00"}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {/* Rotating Mini Needle */}
      <g
        style={{
          transform: `rotate(${curDeg}deg)`,
          transformOrigin: `${cx}px ${cy}px`,
          transition: "transform 110ms linear",
        }}
      >
        <line
          x1={cx}
          y1={cy + 2}
          x2={cx}
          y2={cy - 14}
          stroke={isRed ? "#ef4444" : "#FF8A2B"}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
      <circle cx={cx} cy={cy} r="2.5" fill="#FF6B00" />
    </svg>
  );
}

export default function AmberClusterProgress() {
  const [ratio, setRatio] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [activeGear, setActiveGear] = useState("N");
  const [sweepRatio, setSweepRatio] = useState<number | null>(null);
  const [shiftOpen, setShiftOpen] = useState(false);
  const sweepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const clusterRootRef = useRef<HTMLDivElement>(null);

  const stopIgnitionSweep = useCallback(() => {
    if (sweepTimerRef.current) {
      clearInterval(sweepTimerRef.current);
      sweepTimerRef.current = null;
    }
    setSweepRatio(null);
  }, []);

  const runIgnitionSweep = useCallback(() => {
    if (sweepTimerRef.current) {
      clearInterval(sweepTimerRef.current);
    }
    const start = performance.now();
    const duration = 8000;
    sweepTimerRef.current = setInterval(() => {
      const elapsed = performance.now() - start;
      const t = Math.min(1, elapsed / duration);
      let val = 0;
      if (t < 0.14) {
        val = 0.06 + 0.05 * Math.sin(t * 95);
      } else if (t < 0.26) {
        const up = (t - 0.14) / 0.12;
        val = 0.1 + up * 0.48;
      } else if (t < 0.58) {
        const settle = (t - 0.26) / 0.32;
        val = 0.58 * (1 - settle) + 0.08 * settle;
      } else if (t < 0.78) {
        const revUp = (t - 0.58) / 0.2;
        val = 0.08 + revUp * 0.78;
      } else {
        const revDown = (t - 0.78) / 0.22;
        val = 0.86 * (1 - revDown) + 0.06 * revDown;
      }
      setSweepRatio(Math.max(0, Math.min(1, val)));
      if (t >= 1) {
        if (sweepTimerRef.current) clearInterval(sweepTimerRef.current);
        sweepTimerRef.current = null;
        setSweepRatio(null);
      }
    }, 30);
  }, []);

  const handleClusterKeyClick = () => {
    playStarterSound();
    runIgnitionSweep();
    window.dispatchEvent(new CustomEvent("ehrt-ignition"));
  };

  const handleJumpTo = (targetId: string) => {
    setShiftOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    const updateScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      setScrollY(window.scrollY);
      if (scrollable <= 0) {
        setRatio(0);
        return;
      }
      setRatio(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    const onIgnition = () => runIgnitionSweep();
    const onIgnitionStop = () => stopIgnitionSweep();

    updateScroll();
    preloadStarterSound();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("ehrt-ignition", onIgnition);
    window.addEventListener("ehrt-ignition-stop", onIgnitionStop);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("ehrt-ignition", onIgnition);
      window.removeEventListener("ehrt-ignition-stop", onIgnitionStop);
      if (sweepTimerRef.current) clearInterval(sweepTimerRef.current);
    };
  }, [runIgnitionSweep, stopIgnitionSweep]);

  useEffect(() => {
    if (!shiftOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShiftOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (
        clusterRootRef.current &&
        !clusterRootRef.current.contains(e.target as Node)
      ) {
        setShiftOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [shiftOpen]);

  // Sync Gear indicator cleanly with the same viewport trigger as Navbar Scroll-Spy
  useEffect(() => {
    const mapGear = new Map(OBSERVED_SECTIONS.map((s) => [s.id, s.gear]));
    const elements = OBSERVED_SECTIONS.map((s) =>
      document.getElementById(s.id)
    ).filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const nextGear = mapGear.get(visible[0].target.id);
          if (nextGear) setActiveGear(nextGear);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isVisible = scrollY > 140 || sweepRatio !== null || shiftOpen;
  const effectiveRatio = sweepRatio !== null ? sweepRatio : ratio;
  const currentStage =
    STAGES.find((s) => s.gear === activeGear) ?? STAGES[0];
  const rpmDisplay = Math.round(800 + effectiveRatio * 6200);

  return (
    <div
      ref={clusterRootRef}
      className={`fixed bottom-4 left-4 md:bottom-5 md:left-5 z-40 transition-all duration-300 ${
        isVisible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      {/* Shift-to-Section Quick Menu Popover */}
      {shiftOpen && (
        <div className="mb-2 w-60 bg-[#14110F]/95 backdrop-blur-md border border-garage-cluster/45 rounded-sm shadow-2xl overflow-hidden">
          <div className="h-[2px] w-full m-stripe" />
          <div className="flex items-center justify-between px-3 py-2 border-b border-garage-border bg-black/50">
            <span className="font-mono text-[10px] uppercase tracking-widest text-garage-cluster">
              Lompat Ke Bagian
            </span>
            <button
              type="button"
              onClick={() => setShiftOpen(false)}
              aria-label="Tutup menu shift"
              className="text-garage-muted hover:text-garage-cream"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-1.5 space-y-1">
            {STAGES.map((stage) => {
              const active = stage.gear === currentStage.gear;
              return (
                <button
                  key={stage.gear}
                  type="button"
                  onClick={() => handleJumpTo(stage.targetId)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-sm text-left font-mono text-[11px] transition-colors ${
                    active
                      ? "bg-garage-cluster/20 text-garage-cluster border border-garage-cluster/40"
                      : "text-garage-sand hover:bg-garage-surface hover:text-garage-cream"
                  }`}
                >
                  <span className="w-5 h-5 flex items-center justify-center rounded-sm bg-black/70 border border-garage-cluster/40 font-bold text-garage-cluster shrink-0">
                    {stage.gear}
                  </span>
                  <span className="truncate">{stage.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* VDO Cluster Pod Pill */}
      <div className="relative flex items-center gap-2.5 md:gap-3 bg-[#110f0d]/95 backdrop-blur-md border border-garage-cluster/40 px-2.5 py-2 md:px-3.5 md:py-2 rounded-sm shadow-[0_10px_34px_rgba(0,0,0,0.75)] overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-[2px] m-stripe opacity-85" />

        {/* Clickable Gear Box -> opens Shift-to-Section */}
        <button
          type="button"
          onClick={() => setShiftOpen((prev) => !prev)}
          title="Klik untuk lompat antar bagian"
          aria-label="Pilih gear untuk lompat bagian"
          className="flex flex-col items-center justify-center w-8 h-9 md:w-9 md:h-10 rounded-sm bg-black/85 border border-garage-cluster/50 hover:border-garage-cluster transition-colors shrink-0 relative"
        >
          <span className="font-mono text-[7px] md:text-[8px] leading-none text-garage-cluster/75 uppercase">
            Gear
          </span>
          <span className="font-mono text-sm md:text-base font-bold leading-none text-garage-cluster drop-shadow-[0_0_6px_rgba(255,107,0,0.8)] mt-0.5">
            {sweepRatio !== null ? "S" : currentStage.gear}
          </span>
          <ChevronUp className="w-2.5 h-2.5 text-garage-cluster/60 absolute -top-0.5 -right-0.5 hidden md:block" />
        </button>

        {/* Mini Analog Dial (Desktop) */}
        <div className="hidden md:block">
          <MiniAnalogDial ratio={effectiveRatio} />
        </div>

        {/* Readout */}
        <div className="flex flex-col min-w-[74px] md:min-w-[116px]">
          <span className="font-mono text-[9px] md:text-[10px] tracking-wider text-garage-cluster-soft uppercase truncate max-w-[90px] md:max-w-[130px]">
            {sweepRatio !== null ? "ENGINE START" : currentStage.label}
          </span>
          <span className="font-mono text-[10px] md:text-[11px] font-semibold text-garage-cluster tabular-nums">
            {rpmDisplay} RPM
          </span>
        </div>

        {/* Ignition Starter Sound + Sweep Trigger */}
        <button
          type="button"
          onClick={handleClusterKeyClick}
          title="ENGINE START"
          aria-label="ENGINE START"
          className="p-1.5 md:p-2 rounded-sm bg-garage-surface border border-garage-cluster/35 text-garage-cluster hover:bg-garage-cluster hover:text-black transition-colors shrink-0"
        >
          <KeyRound className="w-3.5 h-3.5" />
        </button>

        {/* Shift Back To Top (Desktop) */}
        {ratio > 0.15 && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            title="Kembali ke atas"
            aria-label="Kembali ke atas"
            className="hidden md:inline-flex p-2 rounded-sm bg-garage-surface border border-garage-cluster/30 text-garage-cluster hover:bg-garage-cluster hover:text-black transition-colors shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
