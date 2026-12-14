"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Gauge, MessageCircle, Wrench } from "lucide-react";
import { CHASSIS_GUIDES, buildWhatsAppLink } from "@/data/garage";
import CheckControlPanel from "@/components/CheckControlPanel";

export default function ChassisGuide() {
  const [selectedId, setSelectedId] = useState(CHASSIS_GUIDES[0].id);
  const current =
    CHASSIS_GUIDES.find((c) => c.id === selectedId) ?? CHASSIS_GUIDES[0];

  return (
    <section
      id="chassis-guide"
      className="py-20 lg:py-24 bg-garage-bg relative border-b border-garage-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2 flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              <span>04 // Panduan Seri BMW Anda</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
              PAHAM KARAKTER TIAP GENERASI BMW
            </h2>
          </div>
          <p className="text-garage-sand max-w-md text-sm sm:text-base">
            Setiap seri BMW punya titik krusial berbeda. Pilih seri BMW
            Anda untuk melihat fokus pengecekan di EHRT Garage.
          </p>
        </div>

        {/* Classic BMW Amber Cluster Selector Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {CHASSIS_GUIDES.map((chassis) => {
            const active = chassis.id === selectedId;
            return (
              <button
                key={chassis.id}
                type="button"
                onClick={() => setSelectedId(chassis.id)}
                className={`text-left p-4 sm:p-5 rounded-sm border transition-all ${
                  active
                    ? "bg-[#191512] border-garage-cluster shadow-[0_0_24px_rgba(255,107,0,0.16)]"
                    : "bg-garage-surface border-garage-border hover:border-garage-sand/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] uppercase tracking-widest ${
                      active ? "text-garage-cluster" : "text-garage-muted"
                    }`}
                  >
                    {chassis.era}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      active
                        ? "bg-garage-cluster shadow-[0_0_8px_#FF6B00]"
                        : "bg-garage-border"
                    }`}
                  />
                </div>
                <p className="font-display text-3xl sm:text-4xl tracking-wider text-garage-cream mt-1">
                  {chassis.code}
                </p>
                <p className="font-mono text-[11px] text-garage-sand/80 mt-0.5 truncate">
                  {chassis.engines}
                </p>
              </button>
            );
          })}
        </div>

        {/* Diagnostic Cluster Detail Card */}
        <div className="bg-[#161311] border border-garage-cluster/35 rounded-sm overflow-hidden grid lg:grid-cols-12 shadow-2xl">
          {/* Left Readout */}
          <div className="lg:col-span-7 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs px-3 py-1 rounded-sm bg-black/70 border border-garage-cluster/50 text-garage-cluster">
                  SERI // {current.code}
                </span>
                <span className="font-mono text-xs text-garage-sand/80">
                  {current.nickname} · {current.engines}
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-garage-cream">
                FOKUS PENGECEKAN & PERAWATAN {current.code}
              </h3>

              <p className="text-sm sm:text-base text-garage-sand leading-relaxed">
                {current.summary}
              </p>

              <div className="pt-2 space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-garage-cluster-soft">
                  Checklist Prioritas Di Bengkel:
                </p>
                <ul className="space-y-2.5">
                  {current.focusChecks.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-garage-cream"
                    >
                      <CheckCircle2 className="w-4 h-4 text-garage-cluster shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-garage-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-garage-sand">
                <Wrench className="w-4 h-4 text-garage-cluster shrink-0" />
                <span>
                  <strong className="text-garage-cream">Sering Dikerjakan:</strong>{" "}
                  {current.popularWork}
                </span>
              </div>

              <a
                href={buildWhatsAppLink(
                  `Halo EHRT Garage, saya punya unit ${current.code} (${current.engines}) dan ingin konsultasi pengecekan / pengerjaan.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-sm font-semibold px-5 py-3 rounded-sm transition-all shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konsultasi {current.code}</span>
              </a>
            </div>
          </div>

          {/* Right Photo with Cluster Frame */}
          <div className="lg:col-span-5 min-w-0 relative min-h-[280px] lg:min-h-[420px] border-t lg:border-t-0 lg:border-l border-garage-border">
            <Image
              src={current.image}
              alt={`Penanganan ${current.code} di EHRT Garage`}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[50%_62%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 bg-black/75 backdrop-blur-sm border border-garage-cluster/40 p-3.5 rounded-sm">
              <p className="font-mono text-[10px] uppercase tracking-widest text-garage-cluster">
                Spesialisasi EHRT Garage
              </p>
              <p className="text-xs sm:text-sm text-garage-cream mt-0.5">
                {current.code} · {current.popularWork}
              </p>
            </div>
          </div>
        </div>

        {/* Classic BMW E30/E34 Overhead Check Control Diagnostic Panel */}
        <CheckControlPanel activeChassis={current.code} />
      </div>
    </section>
  );
}
