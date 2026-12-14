"use client";

import { useState } from "react";
import Image from "next/image";
import { Crosshair, MessageCircle, Wrench } from "lucide-react";
import { buildWhatsAppLink } from "@/data/garage";

interface Hotspot {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  xPercent: number;
  yPercent: number;
}

const HOTSPOTS: Hotspot[] = [
  {
    id: "apron",
    code: "01",
    title: "Bodykit & Apron M-Tech II",
    subtitle: "Convert & Panel Fitting",
    description:
      "Pemasangan dan penyetelan presisi bemper, apron depan, serta list bodi agar nat tetap lurus dan proporsional seperti standar pabrikan maupun konsep custom.",
    specs: ["Fitting Bemper & Valance", "Nat Bodi Presisi", "Konversi M-Tech / Coupe"],
    xPercent: 64,
    yPercent: 78,
  },
  {
    id: "engine",
    code: "02",
    title: "Ruang Mesin & Pengapian BMW",
    subtitle: "Tune Up · Diagnostik · Overhaul",
    description:
      "Penanganan mesin 4 & 6 silinder BMW (M10, M20, M40, M50), perapihan selang & kabel ruang mesin, atasi overheat, hingga kalibrasi langsam halus.",
    specs: ["Tune Up & Scan ECU", "Overhaul Mesin Klasik", "Perapihan Engine Bay"],
    xPercent: 52,
    yPercent: 45,
  },
  {
    id: "stance",
    code: "03",
    title: "Kaki-Kaki, Axle & Velg BBS",
    subtitle: "Suspensi & Fitment",
    description:
      "Rekondisi bushing arm, ball joint, shockbreaker, dan pengereman dipadukan dengan penyetelan fitment velg BBS klasik agar tetap nyaman serta mantap bermanuver.",
    specs: ["Bushing & Shockbreaker", "Setup Stance & Camber", "Velg Klasik BBS / Style 5"],
    xPercent: 30,
    yPercent: 71,
  },
  {
    id: "paint",
    code: "04",
    title: "Lapisan Epoksi, Cat & Livery",
    subtitle: "Body Repair & Repaint",
    description:
      "Perbaikan titik karat bodi, pelapisan epoksi pelindung, pengecatan ulang menyeluruh di bilik cat EHRT, hingga aplikasi livery M-Sport klasik.",
    specs: ["Kerok Total & Epoksi", "Repaint Clear Coat Basah", "Livery M-Sport Classic"],
    xPercent: 12,
    yPercent: 62,
  },
];

export default function BuildAnatomy() {
  const [activeId, setActiveId] = useState<string>(HOTSPOTS[0].id);
  const current = HOTSPOTS.find((h) => h.id === activeId) ?? HOTSPOTS[0];

  return (
    <section
      id="build-anatomy"
      className="py-20 lg:py-24 bg-garage-bg border-b border-garage-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2 flex items-center gap-2">
              <Crosshair className="w-4 h-4" />
              <span>02 // Bedah Detail Garapan E30</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
              LIHAT LEBIH DEKAT SETIAP BAGIAN GARAPAN
            </h2>
          </div>
          <p className="text-garage-sand max-w-md text-sm sm:text-base">
            Klik atau sentuh titik penanda pada foto BMW E30 di bawah untuk
            melihat detail pengerjaan dari depan hingga buritan.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Photo Canvas — locked 5:4 aspect ratio matching 1600x1280 image */}
          <div className="lg:col-span-7 min-w-0">
            <div className="relative w-full aspect-[5/4] rounded-sm overflow-hidden border border-garage-border bg-black shadow-2xl">
              <Image
                src="/images/workshop/e30-mtech-putih.jpg"
                alt="Anatomi pengerjaan BMW E30 M-Tech II di EHRT Garage"
                fill
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />

              {/* Hotspot Markers */}
              {HOTSPOTS.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    aria-label={`Lihat detail ${spot.title}`}
                    style={{
                      left: `${spot.xPercent}%`,
                      top: `${spot.yPercent}%`,
                    }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group focus:outline-none"
                  >
                    {active && (
                      <span className="absolute inset-0 -m-1.5 rounded-full bg-garage-cluster/45 animate-ping" />
                    )}
                    <span
                      className={`relative flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full font-mono text-xs font-bold border-2 transition-all shadow-xl ${
                        active
                          ? "bg-garage-cluster border-white text-black scale-110 shadow-[0_0_20px_rgba(255,107,0,0.85)]"
                          : "bg-black/80 border-garage-cream/80 text-garage-cream hover:border-garage-cluster hover:text-garage-cluster"
                      }`}
                    >
                      {spot.code}
                    </span>
                  </button>
                );
              })}

              {/* Bottom Caption Pill */}
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] sm:text-xs bg-black/80 border border-garage-border px-3 py-1.5 rounded-sm text-garage-cream">
                  Titik Aktif: {current.code} · {current.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Detail Readout */}
          <div className="lg:col-span-5 min-w-0 bg-garage-surface border border-garage-border rounded-sm p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Quick Step Pills */}
              <div className="grid grid-cols-4 gap-2">
                {HOTSPOTS.map((spot) => {
                  const active = spot.id === activeId;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveId(spot.id)}
                      className={`py-2 px-2 rounded-sm font-mono text-xs border transition-all ${
                        active
                          ? "bg-garage-cluster text-black font-bold border-garage-cluster"
                          : "bg-garage-bg border-garage-border text-garage-sand hover:border-garage-sand/50"
                      }`}
                    >
                      #{spot.code}
                    </button>
                  );
                })}
              </div>

              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-garage-cluster">
                  {current.subtitle}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-garage-cream mt-1">
                  {current.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-garage-sand leading-relaxed">
                {current.description}
              </p>

              <div className="pt-2 border-t border-garage-border space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-garage-muted flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-garage-cluster" />
                  <span>Cakupan Pengerjaan Bagian Ini:</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {current.specs.map((spec) => (
                    <span
                      key={spec}
                      className="font-mono text-xs px-3 py-1.5 bg-garage-bg border border-garage-border text-garage-cream rounded-sm"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppLink(
                `Halo EHRT Garage, saya ingin tanya mengenai pengerjaan "${current.title}" (${current.subtitle}) untuk BMW saya.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white font-semibold px-5 py-3.5 rounded-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi Bagian Ini via WA</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
