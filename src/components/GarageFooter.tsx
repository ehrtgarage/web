"use client";

import Image from "next/image";
import {
  ArrowUp,
  Clock,
  Facebook,
  Instagram,
  KeyRound,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Store,
} from "lucide-react";
import { GARAGE_INFO, buildWhatsAppLink } from "@/data/garage";
import { playStarterSound } from "@/lib/starterSound";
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

export default function GarageFooter() {
  const handleStarter = () => {
    playStarterSound();
    window.dispatchEvent(new CustomEvent("ehrt-ignition"));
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
              className="inline-flex items-center gap-2 px-4 py-3 rounded-sm bg-garage-bg border border-garage-cluster/45 hover:border-garage-cluster text-garage-cluster font-mono text-xs tracking-[0.16em] uppercase transition-colors"
            >
              <KeyRound className="w-4 h-4" />
              <span>ENGINE START</span>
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

            {/* Classic BMW VIN-Style Spec Plate */}
            <div className="bg-garage-surface/80 border border-garage-border rounded-sm p-3.5 font-mono text-[10px] space-y-1.5">
              <div className="flex items-center justify-between border-b border-garage-border/70 pb-1 text-garage-cluster">
                <span>PELAT IDENTITAS SPESIALIS BMW</span>
                <span>EST. {GARAGE_INFO.established}</span>
              </div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-garage-sand">
                <span className="text-garage-muted">FOKUS:</span>
                <span className="text-right text-garage-cream">
                  KHUSUS BMW
                </span>
                <span className="text-garage-muted">PILAR:</span>
                <span className="text-right text-garage-cream">
                  CONVERT · RESTORASI · REPAINT
                </span>
                <span className="text-garage-muted">LOKASI:</span>
                <span className="text-right text-garage-cream">
                  CIBADAK · SUKABUMI
                </span>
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

          {/* Col 4: Kontak, Media Sosial & Online Shop */}
          <div className="md:col-span-3 min-w-0 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-garage-red-bright">
              Kontak &amp; Kanal Resmi
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-garage-sand/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-garage-red-bright shrink-0 mt-0.5" />
                <span>{GARAGE_INFO.address}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-garage-red-bright shrink-0 mt-0.5" />
                <div>
                  <p>{GARAGE_INFO.hours.weekdays}</p>
                  <p className="text-xs text-garage-muted">
                    {GARAGE_INFO.hours.sunday}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-garage-red-bright shrink-0" />
                <span>
                  {GARAGE_INFO.whatsappDisplay} ({GARAGE_INFO.pic})
                </span>
              </div>
            </div>

            {/* Group 1: Media Sosial */}
            <div className="pt-2 border-t border-garage-border/60 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-garage-muted">
                Media Sosial
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={GARAGE_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-red text-xs text-garage-cream transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-garage-red-bright shrink-0" />
                  <span>Instagram</span>
                </a>
                <a
                  href={GARAGE_INFO.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-[#25F4EE] text-xs text-garage-cream transition-colors"
                >
                  <TikTokIcon className="w-3.5 h-3.5 text-[#25F4EE] shrink-0" />
                  <span>TikTok</span>
                </a>
                <a
                  href={GARAGE_INFO.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm bg-garage-surface border border-garage-border hover:border-garage-m-sky text-xs text-garage-cream transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5 text-garage-m-sky shrink-0" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* Group 2: Online Shop */}
            <div className="pt-2 border-t border-garage-border/60 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-garage-cluster-soft">
                Online Shop · Part Resmi
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={GARAGE_INFO.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm bg-garage-surface border border-garage-border hover:border-[#EE4D2D] text-xs text-garage-cream transition-colors min-w-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#EE4D2D] shrink-0" />
                  <span className="truncate">Shopee</span>
                </a>
                <a
                  href={GARAGE_INFO.tokopedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-sm bg-garage-surface border border-garage-border hover:border-[#03AC0E] text-xs text-garage-cream transition-colors min-w-0"
                >
                  <Store className="w-3.5 h-3.5 text-[#03AC0E] shrink-0" />
                  <span className="truncate">Tokopedia</span>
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
