"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Instagram,
  KeyRound,
  MessageCircle,
  Power,
  ShoppingBag,
  Store,
} from "lucide-react";
import { GARAGE_INFO, buildWhatsAppLink } from "@/data/garage";
import { playStarterSound, stopStarterSound } from "@/lib/starterSound";
import { TikTokIcon } from "@/components/BrandIcons";

const FOOTER_NAV = [
  { label: "Spesialisasi & Before/After", href: "#spesialisasi" },
  { label: "Bedah Garapan E30", href: "#build-anatomy" },
  { label: "Studio Warna & Repaint", href: "#paint-studio" },
  { label: "Panduan Seri BMW", href: "#chassis-guide" },
  { label: "Tentang EHRT & Tim", href: "#tentang" },
  { label: "Layanan Bengkel", href: "#layanan" },
  { label: "Galeri 35mm", href: "#galeri" },
  { label: "FAQ Pelanggan", href: "#faq" },
];

const SPEC_ROWS = [
  { label: "FOKUS", value: "KHUSUS BMW" },
  { label: "PILAR", value: "CONVERT · RESTORASI · REPAINT" },
  { label: "LOKASI", value: "CIBADAK · SUKABUMI" },
];

export default function GarageFooter() {
  const [ignitionOn, setIgnitionOn] = useState(false);

  useEffect(() => {
    const onStart = () => setIgnitionOn(true);
    const onStop = () => setIgnitionOn(false);
    window.addEventListener("ehrt-ignition", onStart);
    window.addEventListener("ehrt-ignition-stop", onStop);
    return () => {
      window.removeEventListener("ehrt-ignition", onStart);
      window.removeEventListener("ehrt-ignition-stop", onStop);
    };
  }, []);

  const handleStarter = () => {
    if (!ignitionOn) {
      playStarterSound();
      window.dispatchEvent(new CustomEvent("ehrt-ignition"));
    } else {
      stopStarterSound();
      window.dispatchEvent(new CustomEvent("ehrt-ignition-stop"));
    }
  };

  return (
    <footer className="bg-[#0b0a09] text-garage-cream relative overflow-hidden">
      {/* Checkered Pit Divider + BMW M-Stripe */}
      <div className="h-4 w-full checkered-strip opacity-55" />
      <div className="h-[3px] w-full m-stripe" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 md:pb-24">
        {/* Pre-Footer Editorial Banner */}
        <div className="bg-garage-surface border border-garage-border rounded-sm p-6 sm:p-8 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
          <div className="pointer-events-none absolute -right-10 -top-10 w-56 h-56 rounded-full bg-garage-red/10 blur-3xl" />

          <div className="space-y-1.5 relative z-10 max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-garage-cluster">
              Siap Masuk Garasi // Cibadak, Sukabumi
            </span>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-[42px] tracking-wide text-garage-cream leading-none">
              PUNYA BMW YANG SIAP DIRAWAT, DI-CONVERT, ATAU DI-REPAINT?
            </h3>
            <p className="text-xs sm:text-sm text-garage-sand/90">
              Ngobrol santai dulu dengan Admin &amp; tim EHRT—cek kebutuhan
              unit Anda sebelum mampir ke bengkel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
            <button
              type="button"
              onClick={handleStarter}
              className={`inline-flex items-center gap-2 px-4 py-3 rounded-sm border font-mono text-xs tracking-[0.16em] uppercase transition-all ${
                ignitionOn
                  ? "bg-garage-red/20 border-garage-red-bright text-garage-cream shadow-[0_0_16px_rgba(224,36,36,0.35)]"
                  : "bg-garage-bg border-garage-cluster/45 hover:border-garage-cluster text-garage-cluster"
              }`}
            >
              {ignitionOn ? (
                <>
                  <Power className="w-4 h-4 text-garage-red-bright" />
                  <span>ENGINE STOP</span>
                </>
              ) : (
                <>
                  <KeyRound className="w-4 h-4" />
                  <span>ENGINE START</span>
                </>
              )}
            </button>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-garage-red hover:bg-garage-red-bright text-white text-sm font-semibold transition-all shadow-lg shadow-garage-red/25"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat WhatsApp Sekarang</span>
            </a>
          </div>
        </div>

        {/* 4-Column Heritage Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-garage-border">
          {/* Col 1: Brand + Vintage VIN Spec Plate */}
          <div className="md:col-span-4 min-w-0 space-y-5">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-12 shrink-0">
                <Image
                  src="/images/logo/ehrt-logo.png"
                  alt="Logo EHRT Garage"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-3xl tracking-wider text-garage-cream leading-none">
                  {GARAGE_INFO.name}
                </p>
                <p className="font-mono text-[11px] text-garage-muted uppercase tracking-wider mt-1">
                  {GARAGE_INFO.fullName}
                </p>
              </div>
            </div>

            <p className="text-sm text-garage-sand/85 leading-relaxed">
              Bengkel spesialis BMW klasik &amp; modern di Cibadak, Sukabumi.
              Menangani perawatan rutin, convert bodi, restorasi menyeluruh,
              hingga repaint berkualitas.
            </p>

            {/* Classic BMW VIN-Style Typenschild Spec Plate */}
            <div className="relative bg-[#141210] border border-garage-border rounded-sm p-4 font-mono shadow-inner">
              {/* Subtle Stamped Corner Rivets */}
              <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-garage-border" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-garage-border" />
              <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-garage-border" />
              <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-garage-border" />

              <div className="flex items-center justify-between gap-2 border-b border-garage-border/80 pb-2 mb-2.5">
                <span className="text-[10px] tracking-[0.14em] uppercase text-garage-cluster font-semibold">
                  EHRT // SPESIALIS BMW
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-sm bg-garage-cluster/15 border border-garage-cluster/40 text-garage-cluster whitespace-nowrap">
                  EST. {GARAGE_INFO.established}
                </span>
              </div>

              <div className="divide-y divide-dashed divide-garage-border/60 text-[10px] sm:text-[11px]">
                {SPEC_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-3 py-1.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-garage-muted tracking-wider shrink-0">
                      {row.label}
                    </span>
                    <span className="text-garage-cream text-right tracking-wide">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 2: Navigasi Garasi */}
          <div className="md:col-span-3 min-w-0 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-garage-red-bright">
              Navigasi Garasi
            </p>
            <ul className="space-y-2">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-garage-sand/90 hover:text-garage-cream hover:translate-x-1 inline-block transition-all"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Seri BMW Ditangani */}
          <div className="md:col-span-2 min-w-0 space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-garage-red-bright">
              Fokus Seri BMW
            </p>
            <ul className="space-y-2">
              {GARAGE_INFO.chassisSupported.map((chassis) => (
                <li key={chassis}>
                  <a
                    href="#chassis-guide"
                    className="font-mono text-xs text-garage-sand/90 hover:text-garage-cluster transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-garage-cluster/75" />
                    <span>{chassis}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Media Sosial & Online Shop Resmi (terpisah rapi tanpa mengulang blok alamat) */}
          <div className="md:col-span-3 min-w-0 space-y-5">
            {/* Group 1: Media Sosial */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-garage-red-bright">
                Media Sosial
              </p>
              <div className="space-y-2">
                <a
                  href={GARAGE_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2.5 px-3 py-2 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-red transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Instagram className="w-4 h-4 text-garage-red-bright shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-garage-cream leading-tight">
                        Instagram
                      </p>
                      <p className="font-mono text-[10px] text-garage-muted truncate">
                        {GARAGE_INFO.instagramHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-garage-muted group-hover:text-garage-cream shrink-0 transition-colors" />
                </a>

                <a
                  href={GARAGE_INFO.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2.5 px-3 py-2 rounded-sm bg-garage-surface border border-garage-border hover:border-[#25F4EE] transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <TikTokIcon className="w-4 h-4 text-[#25F4EE] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-garage-cream leading-tight">
                        TikTok
                      </p>
                      <p className="font-mono text-[10px] text-garage-muted truncate">
                        {GARAGE_INFO.tiktokHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-garage-muted group-hover:text-garage-cream shrink-0 transition-colors" />
                </a>

                <a
                  href={GARAGE_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2.5 px-3 py-2 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-m-sky transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Facebook className="w-4 h-4 text-garage-m-sky shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-garage-cream leading-tight">
                        Facebook
                      </p>
                      <p className="font-mono text-[10px] text-garage-muted truncate">
                        {GARAGE_INFO.facebookHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-garage-muted group-hover:text-garage-cream shrink-0 transition-colors" />
                </a>
              </div>
            </div>

            {/* Group 2: Online Shop */}
            <div className="space-y-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-garage-cluster-soft">
                Online Shop · Part Resmi
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={GARAGE_INFO.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-2.5 rounded-sm bg-garage-surface border border-garage-border hover:border-[#EE4D2D] transition-colors min-w-0"
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <ShoppingBag className="w-4 h-4 text-[#EE4D2D] shrink-0" />
                    <ArrowUpRight className="w-3 h-3 text-garage-muted group-hover:text-garage-cream shrink-0" />
                  </div>
                  <p className="text-xs font-semibold text-garage-cream leading-tight">
                    Shopee
                  </p>
                  <p className="font-mono text-[10px] text-garage-muted truncate">
                    {GARAGE_INFO.shopeeHandle}
                  </p>
                </a>

                <a
                  href={GARAGE_INFO.tokopedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-2.5 rounded-sm bg-garage-surface border border-garage-border hover:border-[#03AC0E] transition-colors min-w-0"
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <Store className="w-4 h-4 text-[#03AC0E] shrink-0" />
                    <ArrowUpRight className="w-3 h-3 text-garage-muted group-hover:text-garage-cream shrink-0" />
                  </div>
                  <p className="text-xs font-semibold text-garage-cream leading-tight">
                    Tokopedia
                  </p>
                  <p className="font-mono text-[10px] text-garage-muted truncate">
                    {GARAGE_INFO.tokopediaHandle}
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Film Roll Sign-Off */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-garage-muted">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {GARAGE_INFO.name} (
            {GARAGE_INFO.fullName}). Cibadak, Sukabumi.
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-wider">
              EDISI 35MM · BENGKEL SPESIALIS BMW
            </span>
            <a
              href="#top"
              aria-label="Kembali ke paling atas"
              className="inline-flex items-center gap-1 font-mono text-[11px] text-garage-sand hover:text-garage-cluster transition-colors"
            >
              <span>ATAS</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
