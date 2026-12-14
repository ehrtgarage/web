"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Camera,
  Car,
  ChevronUp,
  MessageCircle,
  Palette,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PAINT_COLORS, buildWhatsAppLink } from "@/data/garage";
import E30PreviewSvg, {
  HeadlightMode,
  LiveryMode,
  StanceMode,
  WheelFinish,
} from "@/components/E30PreviewSvg";

export default function PaintStudio() {
  const [selectedId, setSelectedId] = useState(PAINT_COLORS[0].id);
  const [livery, setLivery] = useState<LiveryMode>("m-stripe");
  const [headlights, setHeadlights] = useState<HeadlightMode>("yellow");
  const [stance, setStance] = useState<StanceMode>("stance");
  const [wheelFinish, setWheelFinish] = useState<WheelFinish>("silver");
  const [hoodOpen, setHoodOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"sim" | "photo">("sim");

  const current =
    PAINT_COLORS.find((c) => c.id === selectedId) ?? PAINT_COLORS[0];

  const handleReset = () => {
    setSelectedId(PAINT_COLORS[0].id);
    setLivery("oem");
    setHeadlights("off");
    setStance("oem");
    setWheelFinish("silver");
    setHoodOpen(false);
    setViewMode("sim");
  };

  const liveryLabel = livery === "m-stripe" ? "Stripe M-Sport" : "Polos OEM";
  const headlightLabel =
    headlights === "yellow"
      ? "Kuning Klasik"
      : headlights === "white"
      ? "Putih Terang"
      : "Standar";
  const stanceLabel = stance === "stance" ? "Ceper Stance" : "Tinggi OEM";
  const wheelLabel = wheelFinish === "gold" ? "BBS Gold" : "BBS Silver";

  const waMessage = `Halo EHRT Garage, saya baru coba racik konsep BMW E30 di website:\n- Warna Cat: ${current.name} (${current.oemCode})\n- Livery: ${liveryLabel}\n- Lampu: ${headlightLabel}\n- Stance: ${stanceLabel}\n- Velg: ${wheelLabel}\nMohon info estimasi pengerjaannya.`;

  return (
    <section
      id="paint-studio"
      className="py-20 lg:py-24 bg-garage-surface border-b border-garage-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2 flex items-center gap-2">
              <Palette className="w-4 h-4" />
              <span>03 // Studio Warna &amp; Customizer E30</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
              RACIK TAMPILAN BMW E30 IMPIAN ANDA
            </h2>
          </div>
          <p className="text-garage-sand max-w-md text-sm sm:text-base">
            Ubah warna cat, pasang livery M-Sport, nyalakan lampu bulat klasik,
            hingga atur stance &amp; velg BBS secara langsung.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Controls */}
          <div className="lg:col-span-5 min-w-0 bg-garage-bg border border-garage-border rounded-sm p-5 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-5">
              {/* 1. Paint Swatches */}
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-garage-muted">
                    1. Pilih Warna Cat ({PAINT_COLORS.length} Pilihan)
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-garage-muted hover:text-garage-cream transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PAINT_COLORS.map((color) => {
                    const active = color.id === selectedId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(color.id);
                          setViewMode("sim");
                        }}
                        className={`flex items-center gap-2.5 p-2.5 rounded-sm border text-left transition-all ${
                          active
                            ? "bg-garage-card border-garage-cream shadow-md"
                            : "bg-garage-surface/70 border-garage-border hover:border-garage-sand/50"
                        }`}
                      >
                        <span
                          className="w-6 h-6 rounded-sm shrink-0 border border-white/25 shadow-inner"
                          style={{
                            background: `linear-gradient(135deg, ${color.metallicHex} 0%, ${color.hex} 65%)`,
                          }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-garage-cream truncate">
                            {color.name}
                          </p>
                          <p className="font-mono text-[10px] text-garage-muted truncate">
                            {color.oemCode}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Livery, Headlights, Stance & Wheels */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-garage-border">
                {/* Livery */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-garage-muted mb-1.5">
                    2. Livery Bodi
                  </p>
                  <div className="grid grid-cols-2 gap-1 bg-garage-surface p-1 rounded-sm border border-garage-border">
                    <button
                      type="button"
                      onClick={() => {
                        setLivery("oem");
                        setViewMode("sim");
                      }}
                      className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                        livery === "oem"
                          ? "bg-garage-red text-white"
                          : "text-garage-sand hover:text-garage-cream"
                      }`}
                    >
                      Polos
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLivery("m-stripe");
                        setViewMode("sim");
                      }}
                      className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                        livery === "m-stripe"
                          ? "bg-garage-red text-white"
                          : "text-garage-sand hover:text-garage-cream"
                      }`}
                    >
                      M-Stripe
                    </button>
                  </div>
                </div>

                {/* Stance */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-garage-muted mb-1.5">
                    3. Tinggi Kaki
                  </p>
                  <div className="grid grid-cols-2 gap-1 bg-garage-surface p-1 rounded-sm border border-garage-border">
                    <button
                      type="button"
                      onClick={() => {
                        setStance("oem");
                        setViewMode("sim");
                      }}
                      className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                        stance === "oem"
                          ? "bg-garage-red text-white"
                          : "text-garage-sand hover:text-garage-cream"
                      }`}
                    >
                      OEM
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setStance("stance");
                        setViewMode("sim");
                      }}
                      className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                        stance === "stance"
                          ? "bg-garage-red text-white"
                          : "text-garage-sand hover:text-garage-cream"
                      }`}
                    >
                      Ceper
                    </button>
                  </div>
                </div>

                {/* Headlights */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-garage-muted mb-1.5">
                    4. Lampu Bulat
                  </p>
                  <div className="grid grid-cols-3 gap-1 bg-garage-surface p-1 rounded-sm border border-garage-border">
                    {(
                      [
                        { id: "off", label: "Mati" },
                        { id: "yellow", label: "Kuning" },
                        { id: "white", label: "Putih" },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setHeadlights(opt.id);
                          setViewMode("sim");
                        }}
                        className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                          headlights === opt.id
                            ? "bg-garage-cluster text-black font-bold"
                            : "text-garage-sand hover:text-garage-cream"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wheels */}
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-garage-muted mb-1.5">
                    5. Velg BBS
                  </p>
                  <div className="grid grid-cols-2 gap-1 bg-garage-surface p-1 rounded-sm border border-garage-border">
                    <button
                      type="button"
                      onClick={() => {
                        setWheelFinish("silver");
                        setViewMode("sim");
                      }}
                      className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                        wheelFinish === "silver"
                          ? "bg-garage-red text-white"
                          : "text-garage-sand hover:text-garage-cream"
                      }`}
                    >
                      Silver
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setWheelFinish("gold");
                        setViewMode("sim");
                      }}
                      className={`font-mono text-[10px] py-1.5 rounded-sm transition-colors ${
                        wheelFinish === "gold"
                          ? "bg-garage-cluster text-black font-bold"
                          : "text-garage-sand hover:text-garage-cream"
                      }`}
                    >
                      Gold
                    </button>
                  </div>
                </div>
              </div>

              {/* Active Color Spec Summary */}
              <div className="border-t border-garage-border pt-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-garage-cream">
                    {current.name}
                  </h3>
                  <span className="font-mono text-[11px] px-2.5 py-1 bg-garage-surface border border-garage-border text-garage-cluster rounded-sm">
                    {current.oemCode}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-garage-sand/90 leading-relaxed">
                  {current.description}
                </p>
                <div className="bg-garage-surface/80 border border-garage-border p-3 rounded-sm flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-garage-cluster shrink-0 mt-0.5" />
                  <p className="text-xs text-garage-cream">
                    <span className="text-garage-muted">Paduan Cocok: </span>
                    {current.pairing}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white font-semibold px-5 py-3.5 rounded-sm transition-all shadow-lg shadow-garage-red/25"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Kirim Racikan E30 Ini ke WA</span>
            </a>
          </div>

          {/* Right: Live Vector E30 Simulator + Real EHRT Photo Toggle */}
          <div className="lg:col-span-7 min-w-0 bg-garage-bg border border-garage-border rounded-sm overflow-hidden flex flex-col shadow-2xl">
            {/* Top View Mode Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-garage-card border-b border-garage-border">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-garage-cluster shadow-[0_0_8px_#FF6B00]" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-garage-cream">
                  Preview Garasi EHRT
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setViewMode("sim");
                    setHoodOpen((prev) => !prev);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border font-mono text-[11px] transition-all ${
                    hoodOpen && viewMode === "sim"
                      ? "bg-garage-cluster text-black border-garage-cluster font-bold shadow-[0_0_14px_rgba(255,107,0,0.45)]"
                      : "bg-garage-bg border-garage-border text-garage-cluster hover:border-garage-cluster"
                  }`}
                >
                  <ChevronUp
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      hoodOpen && viewMode === "sim" ? "rotate-180" : ""
                    }`}
                  />
                  <span>
                    {hoodOpen && viewMode === "sim"
                      ? "Tutup Kap"
                      : "Buka Kap E30"}
                  </span>
                </button>

                <div className="inline-flex bg-garage-bg border border-garage-border rounded-sm p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode("sim")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm font-mono text-[11px] transition-colors ${
                    viewMode === "sim"
                      ? "bg-garage-red text-white"
                      : "text-garage-sand hover:text-garage-cream"
                  }`}
                >
                  <Car className="w-3.5 h-3.5" />
                  <span>Simulasi E30</span>
                </button>
                {current.image && (
                  <button
                    type="button"
                    onClick={() => setViewMode("photo")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm font-mono text-[11px] transition-colors ${
                      viewMode === "photo"
                        ? "bg-garage-red text-white"
                        : "text-garage-sand hover:text-garage-cream"
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>Foto Asli Garapan</span>
                  </button>
                )}
              </div>
              </div>
            </div>

            {/* Viewport */}
            {viewMode === "photo" && current.image ? (
              <div className="relative flex-1 min-h-[320px] sm:min-h-[420px]">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  className="object-cover object-[50%_58%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/80 border border-white/15 px-3 py-1.5 rounded-sm">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: current.hex }}
                  />
                  <span className="font-mono text-[11px] text-garage-cream">
                    Foto Unit Garapan EHRT · {current.name}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-mono text-xs bg-black/75 border border-garage-border px-3 py-2 text-garage-sand rounded-sm">
                    {current.imageCaption}
                  </p>
                </div>
              </div>
            ) : (
              <E30PreviewSvg
                bodyHex={current.hex}
                metallicHex={current.metallicHex}
                livery={livery}
                headlights={headlights}
                stance={stance}
                wheelFinish={wheelFinish}
                colorName={current.name}
                hoodOpen={hoodOpen}
                onToggleHood={() => setHoodOpen((prev) => !prev)}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
