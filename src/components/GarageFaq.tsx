"use client";

import { useState } from "react";
import { ChevronDown, ClipboardList, MessageCircle } from "lucide-react";
import { FAQ_ITEMS, buildWhatsAppLink } from "@/data/garage";

export default function GarageFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="py-20 lg:py-24 bg-garage-bg border-b border-garage-border relative"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Work-Order Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2 flex items-center gap-2">
              <ClipboardList className="w-4 h-4" />
              <span>08 // Pertanyaan Umum Pelanggan</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wide text-garage-cream">
              PERTANYAAN YANG SERING DITANYAKAN
            </h2>
          </div>

          <span className="inline-flex items-center self-start md:self-auto font-mono text-[11px] uppercase tracking-widest px-3 py-1.5 border border-dashed border-garage-red/70 text-garage-red-bright rounded-sm bg-garage-surface">
            EHRT // CATATAN BENGKEL
          </span>
        </div>

        {/* Work-Order Accordion Sheet */}
        <div className="bg-garage-surface border border-garage-border rounded-sm overflow-hidden divide-y divide-dashed divide-garage-border shadow-2xl">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-7 py-5 flex items-start justify-between gap-4 text-left hover:bg-garage-card/60 transition-colors"
                >
                  <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                    <span className="font-mono text-xs px-2 py-1 rounded-sm bg-garage-bg border border-garage-border text-garage-cluster shrink-0 mt-0.5">
                      {item.ticket}
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-garage-cream leading-snug">
                      {item.question}
                    </span>
                  </div>

                  <ChevronDown
                    className={`w-5 h-5 text-garage-sand shrink-0 mt-0.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-garage-red-bright" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-7 pb-5 pt-1 pl-5 sm:pl-[82px]">
                    <p className="text-sm text-garage-sand/95 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Prompt */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-garage-card/70 border border-garage-border px-5 py-4 rounded-sm">
          <p className="text-xs sm:text-sm text-garage-sand">
            Masih ada pertanyaan teknis soal kondisi BMW Anda atau rencana
            pengiriman unit dari luar kota?
          </p>
          <a
            href={buildWhatsAppLink(
              "Halo EHRT Garage, saya ingin tanya mengenai konsultasi / penitipan unit BMW."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-xs font-semibold px-4 py-2.5 rounded-sm transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Tanya Langsung via WA</span>
          </a>
        </div>
      </div>
    </section>
  );
}
