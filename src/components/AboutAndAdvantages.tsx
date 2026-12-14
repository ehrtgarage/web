import Image from "next/image";
import { ADVANTAGES, GARAGE_INFO } from "@/data/garage";

export default function AboutAndAdvantages() {
  return (
    <section
      id="tentang"
      className="py-20 lg:py-24 bg-garage-surface bg-grid-garage bg-[size:36px_36px] relative border-b border-garage-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Story Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Photos Stack — 35mm Editorial Film Prints */}
          <div className="lg:col-span-6 min-w-0 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 bg-[#0b0a09] p-2 rounded-sm border border-garage-border shadow-2xl group">
              <div className="flex items-center justify-between px-1 pb-1.5 font-mono text-[9px] tracking-widest text-garage-cluster uppercase">
                <span>TIM EHRT GARAGE</span>
                <span>EST. {GARAGE_INFO.established}</span>
              </div>
              <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
                <Image
                  src="/images/workshop/tim-ehrt.jpg"
                  alt="Tim EHRT Garage di Cibadak Sukabumi"
                  fill
                  sizes="(max-width: 1024px) 58vw, 30vw"
                  className="object-cover film-grade"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-garage-cream">
                    Tim EHRT Garage · Cibadak
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-5 space-y-4">
              <div className="bg-[#0b0a09] p-1.5 rounded-sm border border-garage-border shadow-xl group">
                <div className="relative aspect-square rounded-sm overflow-hidden">
                  <Image
                    src="/images/workshop/ornamen-e30-lips.jpg"
                    alt="Ornamen front-cut BMW E30 dan koleksi lips di dinding bambu EHRT"
                    fill
                    sizes="(max-width: 1024px) 42vw, 22vw"
                    className="object-cover film-grade"
                  />
                </div>
                <p className="font-mono text-[9px] tracking-widest text-garage-muted uppercase pt-1.5 px-1">
                  AREA DEPAN GARASI
                </p>
              </div>
              <div className="bg-garage-card border border-garage-border p-4 rounded-sm">
                <p className="font-display text-3xl text-garage-red-bright leading-none">
                  SEJAK {GARAGE_INFO.established}
                </p>
                <p className="text-xs text-garage-sand mt-1.5 leading-relaxed">
                  Melayani perawatan, konversi &amp; restorasi khusus mobil BMW di Sukabumi.
                </p>
              </div>
            </div>
          </div>

          {/* Right Story */}
          <div className="lg:col-span-6 min-w-0 space-y-6">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2">
                05 // Cerita Di Balik Garasi
              </p>
              <h2 className="font-display text-4xl sm:text-5xl tracking-wide text-garage-cream leading-[1.02]">
                EGA HERMAWAN RACING TEAM: BENGKEL DENGAN JIWA KOMUNITAS
              </h2>
            </div>

            <div className="space-y-4 text-garage-sand text-sm sm:text-base leading-relaxed">
              {GARAGE_INFO.story.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <blockquote className="border-l-2 border-garage-cluster pl-4 py-1 italic text-garage-cream/90 text-sm sm:text-base">
                &ldquo;Merawat BMW klasik bukan sekadar mengejar mulus di luar,
                tapi menjaga rasa berkendara dan kebanggaan setiap kali memutar
                kunci kontak.&rdquo;
              </blockquote>
            </div>

            {/* Key Stats Strip */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-garage-border">
              <div className="bg-garage-bg border border-garage-border p-3.5 rounded-sm">
                <p className="font-display text-2xl sm:text-3xl text-garage-cream">
                  {GARAGE_INFO.established}
                </p>
                <p className="font-mono text-[11px] text-garage-muted uppercase">
                  Tahun Berdiri
                </p>
              </div>
              <div className="bg-garage-bg border border-garage-border p-3.5 rounded-sm">
                <p className="font-display text-2xl sm:text-3xl text-garage-cream">
                  BMW E30+
                </p>
                <p className="font-mono text-[11px] text-garage-muted uppercase">
                  Fokus Spesialis
                </p>
              </div>
              <div className="bg-garage-bg border border-garage-border p-3.5 rounded-sm">
                <p className="font-display text-2xl sm:text-3xl text-garage-cream">
                  1 ATAP
                </p>
                <p className="font-mono text-[11px] text-garage-muted uppercase">
                  Mesin · Bodi · Cat
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Keunggulan Utama + Ruang Tunggu Highlight */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2">
                Standar Kerja // Kenapa Pilih EHRT Garage
              </p>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl tracking-wide text-garage-cream">
                NYAMAN UNTUK BMW-NYA, BETAH UNTUK PEMILIKNYA
              </h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {ADVANTAGES.map((adv) => (
              <div
                key={adv.id}
                className="bg-garage-bg border border-garage-border rounded-sm overflow-hidden flex flex-col justify-between group hover:border-garage-sand/50 transition-colors"
              >
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-garage-red-bright tracking-widest">
                      KEUNGGULAN {adv.number}
                    </span>
                    <span className="w-6 h-[2px] m-stripe" />
                  </div>
                  <h4 className="font-display text-2xl tracking-wide text-garage-cream leading-tight">
                    {adv.title}
                  </h4>
                  <p className="text-sm text-garage-sand/90 leading-relaxed">
                    {adv.description}
                  </p>
                </div>

                {adv.image && (
                  <div className="relative h-40 border-t border-garage-border overflow-hidden">
                    <Image
                      src={adv.image}
                      alt={adv.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-[50%_58%] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Lounge Feature Banner */}
          <div className="mt-8 bg-garage-card border border-garage-border rounded-sm overflow-hidden grid lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 min-w-0 relative min-h-[240px] lg:min-h-[290px]">
              <Image
                src="/images/workshop/ruang-tunggu.jpg"
                alt="Ruang Tunggu Ber-AC dengan Meja Blok Mesin di EHRT Garage"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
            <div className="lg:col-span-7 min-w-0 p-6 sm:p-8 lg:p-10 space-y-3">
              <span className="font-mono text-xs uppercase tracking-widest text-garage-red-bright">
                Fasilitas // Ruang Tunggu Nyaman
              </span>
              <h4 className="font-display text-3xl sm:text-4xl tracking-wide text-garage-cream">
                RUANG TUNGGU BER-AC &amp; MEJA BLOK MESIN ASLI
              </h4>
              <p className="text-sm sm:text-base text-garage-sand leading-relaxed">
                Sambil menunggu pengecekan atau servis ringan, Anda bisa bersantai
                di ruang tunggu ber-AC lengkap dengan sofa empuk, air minum, dan
                meja kaca berkaki blok mesin asli—sekalian ngobrol santai bareng
                sesama penghobi BMW.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
