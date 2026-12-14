"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Share2,
  ShoppingBag,
  Store,
} from "lucide-react";
import { GARAGE_INFO, SERVICES, buildWhatsAppLink } from "@/data/garage";
import { TikTokIcon } from "@/components/BrandIcons";
import GarageMapHud from "@/components/GarageMapHud";
import GarageFooter from "@/components/GarageFooter";

const CONSULT_PRESETS = [
  {
    label: "Convert E30",
    car: "BMW E30",
    need: "Convert / Restoration / Repaint",
    note: "Mau konsultasi convert bodi & bodykit M-Tech II.",
  },
  {
    label: "Repaint Full Body",
    car: "BMW E30 / E36",
    need: "Body Repair, Las & Cat",
    note: "Mau tanya estimasi kerok total & repaint full body.",
  },
  {
    label: "Restorasi Total",
    car: "BMW E30",
    need: "Convert / Restoration / Repaint",
    note: "Rencana restorasi bodi, mesin & perapihan interior.",
  },
  {
    label: "Mesin & Kaki-Kaki",
    car: "BMW E36 / E46",
    need: "Kaki-Kaki, Axle & Fitment",
    note: "Mau cek kondisi mesin, kaki-kaki & perawatan rutin.",
  },
];

const ROUTE_GUIDES = [
  {
    id: "jabodetabek",
    label: "Jabodetabek",
    route: "Via Tol Jagorawi → Tol Bocimi (arah Sukabumi / Cibadak)",
    note: "Setelah keluar tol menuju jalur utama Cibadak, lanjut ke arah Jl. Raya Karang Tengah hingga bertemu pagar bambu EHRT Garage di tepi jalan.",
  },
  {
    id: "bandung",
    label: "Bandung / Cianjur",
    route: "Via Padalarang → Cianjur → Kota Sukabumi → Cibadak",
    note: "Dari jalur utama Sukabumi mengarah ke Cibadak / Karang Tengah; area masuk lega untuk kendaraan pribadi maupun towing.",
  },
  {
    id: "sukabumi",
    label: "Sukabumi",
    route: "Jalur Utama Jl. Raya Karang Tengah, Cibadak",
    note: "Sangat mudah dikenali dari pagar bambu panjang khas bengkel dan gerbang lebar langsung dari jalan raya.",
  },
];

export default function LocationAndFooter() {
  const [carType, setCarType] = useState("BMW E30");
  const [needType, setNeedType] = useState("Convert / Restoration / Repaint");
  const [notes, setNotes] = useState("");
  const [routeId, setRouteId] = useState("jabodetabek");
  const activeRoute =
    ROUTE_GUIDES.find((r) => r.id === routeId) ?? ROUTE_GUIDES[0];

  const customWaUrl = buildWhatsAppLink(
    `Halo EHRT Garage, saya mau konsultasi untuk ${carType} (kebutuhan: ${needType}).${
      notes.trim() ? ` Catatan: ${notes.trim()}` : ""
    }`
  );

  return (
    <>
      <section
        id="lokasi"
        className="py-20 lg:py-24 bg-garage-surface relative border-b border-garage-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2">
                09 // Lokasi &amp; Konsultasi
              </p>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
                MAMPIR KE GARASI ATAU NGOBROL DULU VIA WA
              </h2>
            </div>
            <p className="text-garage-sand max-w-md text-sm sm:text-base">
              Mudah dikenali dari pagar bambu khas EHRT di Jalan Raya Karang
              Tengah, Cibadak, Sukabumi.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left: Interactive WhatsApp Consult Builder + Info */}
            <div className="lg:col-span-5 min-w-0 space-y-6">
              <div className="bg-garage-bg border border-garage-border rounded-sm p-6 sm:p-7 space-y-5 relative overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 m-stripe" />

                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-garage-red-bright">
                    Konsultasi Cepat WhatsApp
                  </span>
                  <h3 className="font-display text-3xl tracking-wide text-garage-cream mt-1">
                    KIRIM PESAN KONSULTASI CEPAT
                  </h3>
                  <p className="text-xs sm:text-sm text-garage-sand/90 mt-1">
                    Pilih seri BMW &amp; kebutuhan Anda—pesan langsung tersusun
                    rapi menuju WhatsApp {GARAGE_INFO.pic}.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* One-Click Preset Pills */}
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-garage-muted mb-2">
                      Pilih Cepat Topik Konsultasi:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {CONSULT_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setCarType(preset.car);
                            setNeedType(preset.need);
                            setNotes(preset.note);
                          }}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-cluster hover:text-garage-cluster text-garage-sand transition-colors"
                        >
                          + {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="car-type"
                      className="block font-mono text-xs uppercase tracking-wider text-garage-sand mb-1.5"
                    >
                      Tipe / Seri BMW
                    </label>
                    <input
                      id="car-type"
                      type="text"
                      value={carType}
                      onChange={(e) => setCarType(e.target.value)}
                      placeholder="Contoh: BMW E30 318i / E36 320i / E46"
                      className="w-full bg-garage-surface border border-garage-border rounded-sm px-3.5 py-2.5 text-sm text-garage-cream placeholder:text-garage-muted focus:outline-none focus:border-garage-red"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="need-type"
                      className="block font-mono text-xs uppercase tracking-wider text-garage-sand mb-1.5"
                    >
                      Kebutuhan Pengerjaan
                    </label>
                    <select
                      id="need-type"
                      value={needType}
                      onChange={(e) => setNeedType(e.target.value)}
                      className="w-full bg-garage-surface border border-garage-border rounded-sm px-3.5 py-2.5 text-sm text-garage-cream focus:outline-none focus:border-garage-red"
                    >
                      <option value="Convert / Restoration / Repaint">
                        Convert / Restoration / Repaint
                      </option>
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block font-mono text-xs uppercase tracking-wider text-garage-sand mb-1.5"
                    >
                      Keluhan atau Konsep (Opsional)
                    </label>
                    <textarea
                      id="notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Contoh: mau cek kaki-kaki & tanya estimasi repaint..."
                      className="w-full bg-garage-surface border border-garage-border rounded-sm px-3.5 py-2.5 text-sm text-garage-cream placeholder:text-garage-muted focus:outline-none focus:border-garage-red"
                    />
                  </div>

                  <a
                    href={customWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white font-semibold px-5 py-3.5 rounded-sm transition-all shadow-lg shadow-garage-red/25"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Buka WhatsApp ({GARAGE_INFO.whatsappDisplay})</span>
                  </a>
                </div>
              </div>

              {/* Contact Cards */}
              <div className="bg-garage-bg border border-garage-border rounded-sm p-6 space-y-4">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-garage-red-bright shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-garage-muted">
                      Alamat Bengkel
                    </p>
                    <p className="text-sm text-garage-cream mt-0.5">
                      {GARAGE_INFO.address}
                    </p>
                    <a
                      href={GARAGE_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-garage-red-bright hover:underline mt-1.5"
                    >
                      <span>Buka Petunjuk Arah Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-garage-border">
                  <Clock className="w-5 h-5 text-garage-red-bright shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-garage-muted">
                      Jam Operasional
                    </p>
                    <p className="text-sm text-garage-cream mt-0.5">
                      {GARAGE_INFO.hours.weekdays}
                    </p>
                    <p className="text-xs text-garage-sand/80 mt-0.5">
                      {GARAGE_INFO.hours.sunday}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-garage-border">
                  <Phone className="w-5 h-5 text-garage-red-bright shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-garage-muted">
                      WhatsApp
                    </p>
                    <p className="text-sm text-garage-cream mt-0.5">
                      {GARAGE_INFO.whatsappDisplay} ({GARAGE_INFO.pic})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-garage-border">
                  <Share2 className="w-5 h-5 text-garage-red-bright shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-garage-muted">
                      Media Sosial Resmi
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <a
                        href={GARAGE_INFO.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-red text-xs text-garage-cream transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5 text-garage-red-bright" />
                        <span>Instagram</span>
                        <ExternalLink className="w-3 h-3 text-garage-muted" />
                      </a>
                      <a
                        href={GARAGE_INFO.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-[#25F4EE] text-xs text-garage-cream transition-colors"
                      >
                        <TikTokIcon className="w-3.5 h-3.5 text-[#25F4EE]" />
                        <span>TikTok</span>
                        <ExternalLink className="w-3 h-3 text-garage-muted" />
                      </a>
                      <a
                        href={GARAGE_INFO.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-m-sky text-xs text-garage-cream transition-colors"
                      >
                        <Facebook className="w-3.5 h-3.5 text-garage-m-sky" />
                        <span>Facebook</span>
                        <ExternalLink className="w-3 h-3 text-garage-muted" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-garage-border">
                  <Store className="w-5 h-5 text-garage-cluster shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs uppercase tracking-wider text-garage-muted">
                      Online Shop · Part &amp; Aksesori
                    </p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <a
                        href={GARAGE_INFO.shopee}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-[#EE4D2D] text-xs text-garage-cream transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#EE4D2D]" />
                        <span>Shopee</span>
                        <ExternalLink className="w-3 h-3 text-garage-muted" />
                      </a>
                      <a
                        href={GARAGE_INFO.tokopedia}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-[#03AC0E] text-xs text-garage-cream transition-colors"
                      >
                        <Store className="w-3.5 h-3.5 text-[#03AC0E]" />
                        <span>Tokopedia</span>
                        <ExternalLink className="w-3 h-3 text-garage-muted" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Out-of-Town Route Access Tabs */}
                <div className="pt-3 border-t border-garage-border space-y-2.5">
                  <p className="font-mono text-xs uppercase tracking-wider text-garage-muted">
                    Akses Rute Dari Kota Anda
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {ROUTE_GUIDES.map((item) => {
                      const active = item.id === routeId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setRouteId(item.id)}
                          className={`font-mono text-[11px] px-2.5 py-1 rounded-sm border transition-colors ${
                            active
                              ? "bg-garage-red border-garage-red text-white"
                              : "bg-garage-surface border-garage-border text-garage-sand hover:border-garage-sand/50"
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                  <div className="bg-garage-surface/80 border border-garage-border rounded-sm p-3 space-y-1">
                    <p className="font-mono text-[11px] text-garage-cluster-soft">
                      {activeRoute.route}
                    </p>
                    <p className="text-xs text-garage-sand/90 leading-relaxed">
                      {activeRoute.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Landmark Photos + Google Maps */}
            <div className="lg:col-span-7 min-w-0 flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative h-56 rounded-sm overflow-hidden border border-garage-border group">
                  <Image
                    src="/images/workshop/fasad-bambu.jpg"
                    alt="Fasad depan pagar bambu EHRT Garage dari jalan raya"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-garage-red-bright">
                      Patokan Dari Jalan
                    </span>
                    <p className="text-sm font-medium text-garage-cream">
                      Pagar Bambu Khas di Jl. Raya Karang Tengah
                    </p>
                  </div>
                </div>

                <div className="relative h-56 rounded-sm overflow-hidden border border-garage-border group">
                  <Image
                    src="/images/workshop/area-parkir.jpg"
                    alt="Area masuk & parkir luas EHRT Garage"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-garage-red-bright">
                      Akses Masuk
                    </span>
                    <p className="text-sm font-medium text-garage-cream">
                      Gerbang Lebar & Halaman Parkir Lega
                    </p>
                  </div>
                </div>
              </div>

              {/* Interactive Garage Radar Map */}
              <GarageMapHud />
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Pit-Stop Footer */}
      <GarageFooter />
    </>
  );
}
