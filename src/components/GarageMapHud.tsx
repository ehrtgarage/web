"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Check,
  Compass,
  Copy,
  Layers,
  MapPin,
  Navigation,
  Satellite,
} from "lucide-react";
import { GARAGE_INFO } from "@/data/garage";

type MapMode = "dark" | "satellite" | "standard";

const MODE_OPTIONS: Array<{
  id: MapMode;
  label: string;
  icon: typeof Compass;
}> = [
  { id: "dark", label: "Dark GPS", icon: Compass },
  { id: "satellite", label: "Satelit", icon: Satellite },
  { id: "standard", label: "Standar", icon: Layers },
];

export default function GarageMapHud() {
  const [mode, setMode] = useState<MapMode>("dark");
  const [copied, setCopied] = useState(false);
  const [wibStatus, setWibStatus] = useState<{
    isOpen: boolean;
    label: string;
  } | null>(null);

  useEffect(() => {
    const computeWib = () => {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Jakarta",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const parts = fmt.formatToParts(now);
      const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
      const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
      const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      const mins = hour * 60 + minute;
      const isWorkday = weekday !== "Sun";
      const isOpen = isWorkday && mins >= 8 * 60 + 30 && mins < 17 * 60;
      setWibStatus({
        isOpen,
        label: isOpen
          ? "BUKA · s/d 17.00 WIB"
          : weekday === "Sun"
          ? "MINGGU · BY APPOINTMENT"
          : "TUTUP · BUKA 08.30 WIB",
      });
    };
    computeWib();
    const id = setInterval(computeWib, 60000);
    return () => clearInterval(id);
  }, []);

  const mapSrc =
    mode === "satellite"
      ? `https://www.google.com/maps?q=${GARAGE_INFO.mapsEmbedQuery}&t=k&output=embed`
      : `https://www.google.com/maps?q=${GARAGE_INFO.mapsEmbedQuery}&output=embed`;

  const iframeFilterClass =
    mode === "dark"
      ? "invert-[92%] hue-rotate-180 contrast-[1.06] brightness-[0.92] saturate-[0.8]"
      : mode === "satellite"
      ? "contrast-[1.08] saturate-[1.05]"
      : "";

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(GARAGE_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <div className="w-full min-w-0 flex-1 flex flex-col bg-garage-bg border border-garage-border rounded-sm overflow-hidden shadow-2xl">
      {/* Top BMW M-Heritage Accent Strip */}
      <div className="h-[3px] w-full m-stripe" />

      {/* Top GPS Telemetry Bar */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 px-3 sm:px-4 py-3 bg-garage-card/90 border-b border-garage-border">
        <div className="flex items-center gap-2 min-w-0">
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-garage-red-bright opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-garage-red-bright" />
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-garage-cream truncate">
            PETA GARASI // CIBADAK, SUKABUMI
          </span>
          {wibStatus && (
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] px-2 py-0.5 rounded-sm border whitespace-nowrap shrink-0 ${
                wibStatus.isOpen
                  ? "bg-emerald-950/70 border-emerald-500/40 text-emerald-300"
                  : "bg-amber-950/70 border-amber-500/40 text-amber-300"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  wibStatus.isOpen ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {wibStatus.label}
            </span>
          )}
        </div>

        {/* Map Mode Switcher + Copy Address */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex bg-garage-bg border border-garage-border rounded-sm p-0.5">
            {MODE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMode(opt.id)}
                  className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-sm font-mono text-[10px] sm:text-[11px] transition-all ${
                    active
                      ? "bg-garage-red text-white shadow-sm"
                      : "text-garage-sand hover:text-garage-cream"
                  }`}
                >
                  <Icon className="w-3 h-3 shrink-0" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-sm bg-garage-bg border border-garage-border hover:border-garage-sand/60 font-mono text-[10px] sm:text-[11px] text-garage-sand hover:text-garage-cream transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="text-emerald-400">Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 shrink-0" />
                <span>Salin Alamat</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Interactive Map Viewport with HUD Corner Reticles */}
      <div className="relative w-full h-[300px] sm:h-[360px] lg:flex-1 lg:min-h-[360px] bg-[#0e0d0c] overflow-hidden">
        <iframe
          key={mode === "satellite" ? "sat" : "std"}
          title="Lokasi EHRT Garage di Google Maps"
          src={mapSrc}
          className={`absolute inset-0 w-full h-full border-0 transition-all duration-300 ${iframeFilterClass}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Subtle Edge Vignette (non-blocking) */}
        <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_45px_rgba(18,17,16,0.7)]" />

        {/* Corner HUD Brackets */}
        <div className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-garage-red-bright/80" />
        <div className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-garage-red-bright/80" />
        <div className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-garage-red-bright/80" />
        <div className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-garage-red-bright/80" />
      </div>

      {/* Bottom Waypoint & Navigation Bar */}
      <div className="px-3 sm:px-4 py-3.5 bg-garage-card border-t border-garage-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="relative w-11 h-8 shrink-0 bg-garage-bg border border-garage-border rounded-sm p-1">
            <Image
              src="/images/logo/ehrt-logo.png"
              alt="Pin EHRT Garage"
              fill
              className="object-contain p-0.5"
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-garage-red-bright shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-garage-cream truncate">
                {GARAGE_INFO.name} · Karang Tengah, Cibadak
              </p>
            </div>
            <p className="font-mono text-[10px] sm:text-[11px] text-garage-muted leading-snug line-clamp-2 sm:truncate">
              Patokan: Pagar Bambu Khas di Jl. Raya Karang Tengah
            </p>
          </div>
        </div>

        <a
          href={GARAGE_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-xs font-semibold px-4 py-2.5 rounded-sm transition-all shrink-0 shadow-md shadow-garage-red/20"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Mulai Navigasi Maps</span>
        </a>
      </div>
    </div>
  );
}
