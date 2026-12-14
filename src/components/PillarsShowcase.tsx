"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { BEFORE_AFTER_CASES, PILLARS, buildWhatsAppLink } from "@/data/garage";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

export default function PillarsShowcase() {
  const [activeId, setActiveId] = useState<"convert" | "restoration" | "repaint">(
    "convert"
  );
  const [activeCaseId, setActiveCaseId] = useState(BEFORE_AFTER_CASES[0].id);

  const active = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];
  const activeCase =
    BEFORE_AFTER_CASES.find((c) => c.id === activeCaseId) ??
    BEFORE_AFTER_CASES[0];

  return (
    <section
      id="spesialisasi"
      className="py-20 lg:py-24 bg-garage-surface relative border-b border-garage-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2">
              01 // Pilar Utama EHRT Garage
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
              CONVERT · RESTORATION · REPAINT
            </h2>
          </div>
          <p className="text-garage-sand max-w-md text-sm sm:text-base">
            Tiga pilar pengerjaan utama di EHRT Garage untuk menjaga karakter,
            ketangguhan, dan tampilan BMW klasik Anda tetap berkelas.
          </p>
        </div>

        {/* Interactive Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
          {PILLARS.map((pillar) => {
            const isSelected = pillar.id === activeId;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`text-left p-5 rounded-sm border transition-all duration-200 ${
                  isSelected
                    ? "bg-garage-card border-garage-red shadow-lg shadow-black/40"
                    : "bg-garage-bg/60 border-garage-border hover:border-garage-sand/50"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-mono text-xs tracking-widest ${
                      isSelected ? "text-garage-red-bright" : "text-garage-muted"
                    }`}
                  >
                    PILAR {pillar.index}
                  </span>
                  {isSelected && (
                    <span className="h-1.5 w-8 m-stripe rounded-full" />
                  )}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-garage-cream">
                  {pillar.title}
                </h3>
                <p className="text-xs text-garage-muted mt-1 line-clamp-1">
                  {pillar.chassisFocus}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Showcase Panel */}
        <div className="grid lg:grid-cols-12 bg-garage-bg border border-garage-border rounded-sm overflow-hidden shadow-2xl">
          {/* Photo */}
          <div className="lg:col-span-7 min-w-0 relative min-h-[300px] sm:min-h-[440px]">
            <Image
              src={active.image}
              alt={active.title}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover object-[50%_60%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs bg-black/75 border border-garage-border px-3 py-1.5 text-garage-cream rounded-sm">
                {active.imageCaption}
              </span>
            </div>
          </div>

          {/* Copy & CTA */}
          <div className="lg:col-span-5 min-w-0 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-garage-card/60">
            <div className="space-y-5">
              <div>
                <span className="font-mono text-xs text-garage-red-bright tracking-widest uppercase">
                  Fokus: {active.chassisFocus}
                </span>
                <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-garage-cream mt-1">
                  {active.title}
                </h3>
                <p className="text-sm font-medium text-garage-sand mt-1">
                  {active.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base text-garage-sand/90 leading-relaxed">
                {active.description}
              </p>

              <ul className="space-y-2.5 pt-2 border-t border-garage-border">
                {active.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-garage-cream"
                  >
                    <CheckCircle2 className="w-4 h-4 text-garage-red-bright shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <a
                href={buildWhatsAppLink(
                  `Halo EHRT Garage, saya tertarik konsultasi untuk pengerjaan ${active.title} pada BMW saya.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white font-semibold px-5 py-3.5 rounded-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Estimasi {active.title}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Before / After Real EHRT Garage Reveal */}
        <div className="mt-10 bg-garage-bg border border-garage-border rounded-sm p-5 sm:p-8 space-y-5">
          <div className="space-y-4">
            <div className="max-w-3xl">
              <p className="font-mono text-xs tracking-[0.2em] uppercase text-garage-cluster mb-1">
                Dokumentasi Nyata Sebelum &amp; Sesudah
              </p>
              <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-garage-cream">
                {activeCase.title}
              </h3>
              <p className="text-xs sm:text-sm text-garage-sand/85 mt-1">
                {activeCase.subtitle}
              </p>
            </div>

            {/* Equal-width 4-Tab Case Switcher across all viewports */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
              {BEFORE_AFTER_CASES.map((item) => {
                const selected = item.id === activeCaseId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveCaseId(item.id)}
                    className={`font-mono text-[11px] sm:text-xs px-3 py-2.5 rounded-sm border text-left transition-all leading-snug ${
                      selected
                        ? "bg-garage-red border-garage-red text-white shadow-md shadow-garage-red/20"
                        : "bg-garage-surface border-garage-border text-garage-sand hover:border-garage-sand/50"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <BeforeAfterSlider
            key={activeCase.id}
            beforeSrc={activeCase.beforeSrc}
            afterSrc={activeCase.afterSrc}
            beforeLabel={activeCase.beforeLabel}
            afterLabel={activeCase.afterLabel}
            beforeAlt={activeCase.beforeAlt}
            afterAlt={activeCase.afterAlt}
          />
        </div>
      </div>
    </section>
  );
}
