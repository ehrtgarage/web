import Image from "next/image";
import { ArrowUpRight, MessageCircle, Wrench } from "lucide-react";
import { SERVICES, buildWhatsAppLink } from "@/data/garage";

export default function ServicesGrid() {
  return (
    <section
      id="layanan"
      className="py-20 lg:py-24 bg-garage-bg border-b border-garage-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2">
              06 // Layanan Lengkap Bengkel
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
              APAPUN KEBUTUHAN BMW ANDA
            </h2>
          </div>
          <p className="text-garage-sand max-w-md text-sm sm:text-base">
            Khusus menangani berbagai generasi BMW (E30, E36, E46, E34/E39 &amp;
            seri BMW lainnya). Klik layanan untuk langsung konsultasi via
            WhatsApp.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((srv) => (
            <div
              key={srv.id}
              className="group bg-garage-surface border border-garage-border rounded-sm overflow-hidden flex flex-col justify-between hover:border-garage-red/80 transition-all duration-300 shadow-lg"
            >
              <div>
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden border-b border-garage-border">
                  <Image
                    src={srv.image}
                    alt={srv.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-garage-bg via-black/30 to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="font-mono text-[11px] bg-black/80 border border-garage-border text-garage-cream px-2.5 py-1 rounded-sm">
                      {srv.code}
                    </span>
                    {srv.highlight && (
                      <span className="font-mono text-[10px] uppercase tracking-wider bg-garage-red text-white px-2.5 py-1 rounded-sm">
                        Andalan
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-3">
                  <h3 className="font-display text-2xl sm:text-3xl tracking-wide text-garage-cream">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-garage-sand/90 leading-relaxed">
                    {srv.shortDesc}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {srv.details.map((d) => (
                      <span
                        key={d}
                        className="font-mono text-[11px] px-2.5 py-1 bg-garage-bg border border-garage-border text-garage-sand rounded-sm"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-2">
                <a
                  href={buildWhatsAppLink(
                    `Halo EHRT Garage, saya mau konsultasi layanan "${srv.title}" untuk BMW saya.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-sm bg-garage-bg hover:bg-garage-red text-garage-cream text-sm font-medium border border-garage-border hover:border-garage-red transition-colors"
                >
                  <span>Konsultasi {srv.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}

          {/* Wide Custom Package Card to balance Row 3 (1 + 2 = 3 cols) */}
          <div className="sm:col-span-2 lg:col-span-2 bg-garage-surface border border-garage-border rounded-sm overflow-hidden grid md:grid-cols-12 relative shadow-lg">
            <div className="md:col-span-5 relative min-h-[200px] border-b md:border-b-0 md:border-r border-garage-border">
              <Image
                src="/images/workshop/suasana-bengkel.jpg"
                alt="Deretan unit BMW di bengkel EHRT Garage"
                fill
                className="object-cover film-grade"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest bg-black/80 border border-garage-border text-garage-cluster px-2.5 py-1 rounded-sm">
                PAKET GABUNGAN // SATU ATAP
              </span>
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-garage-red-bright">
                  <Wrench className="w-4 h-4" />
                  <span>Butuh Paket Gabungan?</span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl tracking-wide text-garage-cream leading-tight">
                  PAKET CONVERT + RESTORASI + REPAINT SEKALIGUS
                </h3>
                <p className="text-sm text-garage-sand/90 leading-relaxed">
                  Banyak pemilik BMW memilih menggabungkan pengerjaan mesin,
                  kaki-kaki, las keropos, konversi bodykit, dan cat ulang penuh
                  dalam satu alur kerja agar lebih rapi, serasi, dan efisien
                  waktu.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildWhatsAppLink(
                    "Halo EHRT Garage, saya ingin konsultasi paket gabungan (Convert / Restorasi / Repaint) untuk BMW saya."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-sm font-semibold px-5 py-3 rounded-sm transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Diskusi Paket Custom via WA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
