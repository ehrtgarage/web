import Image from "next/image";
import { ArrowDownRight, MessageCircle } from "lucide-react";
import { GARAGE_INFO, buildWhatsAppLink } from "@/data/garage";
import HeroBadgeCard from "@/components/HeroBadgeCard";

const MARQUEE_ITEMS = [
  "SPESIALIS BMW KLASIK",
  "CONVERT & CUSTOM",
  "TOTAL RESTORATION",
  "BODY REPAIR & REPAINT",
  "E30 · E36 · E46",
  "TUNE UP & DIAGNOSTIK",
  "KAKI-KAKI & AXLE",
  "CIBADAK SUKABUMI",
];

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[92vh] flex flex-col justify-between pt-24 overflow-hidden bg-garage-bg"
    >
      {/* Background Real Photo with 35mm Warm Automotive Film Grading */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/workshop/e30-mtech-putih.jpg"
          alt="BMW E30 M-Tech II Putih hasil garapan EHRT Garage di Cibadak, Sukabumi"
          fill
          sizes="100vw"
          priority
          className="object-cover object-[60%_55%] opacity-55 scale-[1.02] film-grade"
        />
        {/* Warm Charcoal & Asphalt Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-garage-bg via-garage-bg/82 to-garage-bg/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-garage-bg via-transparent to-garage-bg/80" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-16 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 min-w-0 space-y-6">
            {/* Heritage Eyebrow */}
            <div className="inline-flex flex-wrap items-center gap-3 bg-garage-surface/90 border border-garage-border px-3.5 py-2 rounded-sm backdrop-blur-sm">
              <span className="inline-flex h-2 w-8 m-stripe rounded-full" />
              <span className="font-mono text-xs tracking-[0.18em] uppercase text-garage-cream">
                {GARAGE_INFO.fullName} · Sejak {GARAGE_INFO.established}
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-display text-[42px] sm:text-7xl lg:text-[84px] leading-[0.94] tracking-wide text-garage-cream">
              SPESIALIS{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-garage-cream via-garage-sand to-garage-cream">
                BMW KLASIK
              </span>
              <span className="block text-garage-red-bright mt-1">
                CONVERT · RESTORATION · REPAINT
              </span>
            </h1>

            <p className="text-base sm:text-lg text-garage-sand max-w-2xl leading-relaxed">
              {GARAGE_INFO.heroSubtitle}
            </p>

            {/* Chassis Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {GARAGE_INFO.chassisSupported.map((item) => (
                <span
                  key={item}
                  className="font-mono text-xs px-3 py-1.5 bg-garage-card/85 border border-garage-border text-garage-sand rounded-sm"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-garage-red hover:bg-garage-red-bright text-white font-semibold px-6 py-3.5 rounded-sm transition-all shadow-xl shadow-garage-red/30 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Konsultasi BMW via WhatsApp</span>
              </a>

              <a
                href="#spesialisasi"
                className="inline-flex items-center gap-2 bg-garage-surface/90 hover:bg-garage-card border border-garage-border text-garage-cream font-medium px-6 py-3.5 rounded-sm transition-all"
              >
                <span>Lihat Karya & Layanan</span>
                <ArrowDownRight className="w-4 h-4 text-garage-red-bright" />
              </a>
            </div>
          </div>

          {/* Right Garage Badge & Quick Info Card */}
          <div className="lg:col-span-4 min-w-0 flex flex-col items-center lg:items-end">
            <HeroBadgeCard />
          </div>
        </div>
      </div>

      {/* Bottom Pit-Lane Marquee Strip */}
      <div className="relative z-10 w-full border-y border-garage-border bg-garage-surface/95 py-3 overflow-hidden">
        <div className="w-max flex whitespace-nowrap animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={idx} className="inline-flex items-center gap-6 mx-5">
              <span className="font-display text-xl tracking-widest text-garage-cream/90">
                {item}
              </span>
              <span className="w-2 h-2 rotate-45 bg-garage-red" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
