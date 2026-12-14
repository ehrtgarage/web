"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Wrench,
} from "lucide-react";
import { buildWhatsAppLink } from "@/data/garage";

interface CheckControlCell {
  id: string;
  ledCode: string;
  lampLabel: string;
  indonesianLabel: string;
  severity: "amber" | "red";
  symptoms: string;
  ehAction: string;
  checks: string[];
  targetHref: string;
  targetLabel: string;
}

const CHECK_CELLS: CheckControlCell[] = [
  {
    id: "coolant",
    ledCode: "TEMP",
    lampLabel: "COOLANT",
    indonesianLabel: "Suhu & Radiator",
    severity: "red",
    symptoms:
      "Jarum suhu naik saat macet, air radiator cepat berkurang, selang mengeras, atau kipas visko/extra fan kurang bertenaga.",
    ehAction:
      "EHRT memeriksa sistem pendingin secara menyeluruh agar BMW klasik maupun harian tetap adem di kemacetan & perjalanan jauh.",
    checks: [
      "Tes kebocoran radiator, waterpump & pipa bypass",
      "Cek thermostat, visko fan & jalur extra fan",
      "Kuras & bleeding udara sistem pendingin sesuai karakter BMW",
    ],
    targetHref: "#layanan",
    targetLabel: "Lihat Layanan Mesin & Tune Up",
  },
  {
    id: "engine-oil",
    ledCode: "OIL",
    lampLabel: "ENGINE OIL",
    indonesianLabel: "Mesin & Rembes",
    severity: "red",
    symptoms:
      "Tarikan terasa berat, langsam/idle pincang, brebet di putaran bawah, atau muncul rembes oli di gasket & sil mesin.",
    ehAction:
      "Penanganan dari tune up berkala, pembersihan ruang bakar & throttle/AFM, peremajaan packing, hingga overhaul mesin BMW.",
    checks: [
      "Cek kompresi silinder & pengapian tiap busi/koil",
      "Inspeksi gasket cover valve, carter & sil kruk as",
      "Penyetelan langsam halus & respon gas khas 4/6 silinder",
    ],
    targetHref: "#layanan",
    targetLabel: "Lihat Layanan Overhaul & Tune Up",
  },
  {
    id: "suspension",
    ledCode: "AXLE",
    lampLabel: "SUSPENSION",
    indonesianLabel: "Kaki-Kaki & Rem",
    severity: "amber",
    symptoms:
      "Bunyi gluduk saat melewati jalan bergelombang, setir narik ke satu sisi, bodi limbung, atau getar saat pengereman.",
    ehAction:
      "Rekondisi total komponen kaki-kaki, pengereman, hingga penyetelan fitment velg agar tetap nyaman sekaligus presisi dikendalikan.",
    checks: [
      "Cek bushing lower arm, ball joint & tie rod",
      "Inspeksi shockbreaker, per & mounting kopel/as roda",
      "Pengecekan cakram, kampas rem & fitment velg",
    ],
    targetHref: "#layanan",
    targetLabel: "Lihat Layanan Kaki-Kaki & Fitment",
  },
  {
    id: "body-rust",
    ledCode: "BODY",
    lampLabel: "BODY & RUST",
    indonesianLabel: "Bodi, Karat & Cat",
    severity: "amber",
    symptoms:
      "Cat kusam/pecah, gelembung karat di lis kaca, talang air, atau lantai kabin, serta nat panel bodi sudah tidak sejajar.",
    ehAction:
      "Kerok total area bermasalah, las pelat bersih tanpa dempul tebal, proteksi epoksi anti-karat, lalu repaint rapi di bilik cat EHRT.",
    checks: [
      "Inspeksi titik rawan karat (lantai, apron, lis kaca & bagasi)",
      "Pelurusan nat pintu, kap mesin & bemper",
      "Lapisan epoksi, cat ulang & poles finishing basah",
    ],
    targetHref: "#paint-studio",
    targetLabel: "Coba Studio Warna & Repaint",
  },
  {
    id: "convert-kit",
    ledCode: "CONV",
    lampLabel: "CONVERT KIT",
    indonesianLabel: "Upgrade & Bodykit",
    severity: "amber",
    symptoms:
      "Ingin ubah tampilan BMW standar menjadi lebih ikonik—seperti bodykit M-Tech II, konversi bodi coupe look, atau setup stance.",
    ehAction:
      "Pengerjaan konversi bodi khas EHRT Garage dengan fitting panel presisi, bracket kokoh, dan kerapihan trim luar-dalam.",
    checks: [
      "Konsultasi ketersediaan part konversi & bodykit",
      "Fitting presisi bemper, valance, side skirt & ducktail",
      "Penyelarasan celah panel sebelum masuk tahap cat",
    ],
    targetHref: "#spesialisasi",
    targetLabel: "Lihat Hasil Convert Sebelum/Sesudah",
  },
  {
    id: "electrics",
    ledCode: "ECU",
    lampLabel: "ELECTRICS",
    indonesianLabel: "ECU & Kelistrikan",
    severity: "amber",
    symptoms:
      "Mesin susah hidup saat pagi, indikator check engine menyala, sensor membaca tidak wajar, atau kabel ruang mesin semrawut.",
    ehAction:
      "Pembacaan kode fault ECU khusus BMW, penelusuran soket/relay bermasalah, serta perapihan jalur wiring ruang mesin.",
    checks: [
      "Scan diagnostik ECU & pembacaan sensor aktual",
      "Cek sekring, relay pompa bensin & arus pengisian",
      "Perapihan soket & pembungkusan wiring loom ruang mesin",
    ],
    targetHref: "#layanan",
    targetLabel: "Lihat Layanan Diagnostik ECU",
  },
];

interface CheckControlPanelProps {
  activeChassis: string;
}

export default function CheckControlPanel({
  activeChassis,
}: CheckControlPanelProps) {
  const [selectedId, setSelectedId] = useState<string>(CHECK_CELLS[0].id);
  const [lampTestActive, setLampTestActive] = useState(false);
  const [testCompleted, setTestCompleted] = useState(false);
  const testTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const badgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCell =
    CHECK_CELLS.find((c) => c.id === selectedId) ?? CHECK_CELLS[0];

  const triggerLampTest = useCallback(() => {
    if (testTimerRef.current) clearTimeout(testTimerRef.current);
    if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);

    setLampTestActive(true);
    setTestCompleted(false);

    testTimerRef.current = setTimeout(() => {
      setLampTestActive(false);
      setTestCompleted(true);
      badgeTimerRef.current = setTimeout(() => {
        setTestCompleted(false);
      }, 2600);
    }, 1150);
  }, []);

  useEffect(() => {
    const onIgnition = () => {
      triggerLampTest();
    };
    window.addEventListener("ehrt-ignition", onIgnition);
    return () => {
      window.removeEventListener("ehrt-ignition", onIgnition);
      if (testTimerRef.current) clearTimeout(testTimerRef.current);
      if (badgeTimerRef.current) clearTimeout(badgeTimerRef.current);
    };
  }, [triggerLampTest]);

  const waMessage = `Halo EHRT Garage, saya baru cek indikator "${activeCell.lampLabel} (${activeCell.indonesianLabel})" di panel Check Control untuk unit ${activeChassis} saya. Mohon info pengecekannya.`;

  return (
    <div
      id="check-control"
      className="mt-8 bg-[#0e0c0b] border border-garage-border rounded-sm overflow-hidden shadow-2xl"
    >
      {/* Top Bezel Header Bar */}
      <div className="bg-[#151210] border-b border-garage-border px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="h-2 w-7 m-stripe rounded-full shrink-0" />
          <div className="min-w-0">
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-garage-cluster truncate">
              BMW E30 / E34 OVERHEAD CHECK CONTROL
            </p>
            <p className="text-xs sm:text-sm text-garage-cream font-medium truncate">
              Klik indikator keluhan pada unit{" "}
              <span className="text-garage-cluster font-semibold">
                {activeChassis}
              </span>{" "}
              Anda
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {testCompleted && (
            <span className="font-mono text-[10px] px-2.5 py-1 rounded-sm bg-emerald-950/75 border border-emerald-500/40 text-emerald-300 uppercase tracking-wider">
              CHECK OK
            </span>
          )}
          <button
            type="button"
            onClick={triggerLampTest}
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest px-3.5 py-2 rounded-sm border transition-all ${
              lampTestActive
                ? "bg-garage-cluster text-black border-garage-cluster font-bold shadow-[0_0_18px_rgba(255,107,0,0.65)]"
                : "bg-garage-bg border-garage-cluster/45 text-garage-cluster hover:bg-garage-cluster/15 hover:border-garage-cluster"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{lampTestActive ? "TESTING..." : "CHECK / TEST LAMPU"}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Recessed Overhead Indicator Matrix + Diagnostic Readout */}
      <div className="grid lg:grid-cols-12">
        {/* Left: 6 Recessed BMW Overhead Indicator Cells */}
        <div className="lg:col-span-6 p-4 sm:p-6 bg-[#090807] border-b lg:border-b-0 lg:border-r border-garage-border flex flex-col justify-between gap-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CHECK_CELLS.map((cell) => {
              const isSelected = cell.id === selectedId;
              const isLit = isSelected || lampTestActive;
              const isUrgent = cell.severity === "red";

              return (
                <button
                  key={cell.id}
                  type="button"
                  onClick={() => setSelectedId(cell.id)}
                  aria-pressed={isSelected}
                  className={`group relative text-left p-3 sm:p-3.5 rounded-sm border transition-all duration-200 overflow-hidden ${
                    isLit
                      ? isUrgent && isSelected
                        ? "bg-[#1c100f] border-garage-red-bright shadow-[0_0_20px_rgba(224,36,36,0.28)]"
                        : "bg-[#1a130d] border-garage-cluster shadow-[0_0_20px_rgba(255,107,0,0.24)]"
                      : "bg-[#11100f] border-[#26231f] hover:border-garage-sand/40"
                  }`}
                >
                  {/* Top status LED bar */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[9px] tracking-[0.18em] text-garage-muted uppercase">
                      {cell.ledCode}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-all ${
                        isLit
                          ? isUrgent
                            ? "bg-garage-red-bright shadow-[0_0_9px_#E02424]"
                            : "bg-garage-cluster shadow-[0_0_9px_#FF6B00]"
                          : "bg-[#2e2924]"
                      }`}
                    />
                  </div>

                  {/* Backlit Check-Control Window Text */}
                  <p
                    className={`font-mono text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase transition-colors ${
                      isLit
                        ? isUrgent && isSelected
                          ? "text-red-300 drop-shadow-[0_0_8px_rgba(224,36,36,0.65)]"
                          : "text-garage-cluster drop-shadow-[0_0_8px_rgba(255,107,0,0.7)]"
                        : "text-garage-sand/55 group-hover:text-garage-sand"
                    }`}
                  >
                    {cell.lampLabel}
                  </p>
                  <p
                    className={`text-[11px] mt-0.5 truncate transition-colors ${
                      isLit ? "text-garage-cream/90" : "text-garage-muted"
                    }`}
                  >
                    {cell.indonesianLabel}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-garage-border/60 font-mono text-[10px] text-garage-muted">
            <span>UNIT AKTIF: {activeChassis}</span>
            <span>KLIK SALAH SATU LAMPU UNTUK CEK GEJALA</span>
          </div>
        </div>

        {/* Right: Workshop Diagnostic Readout */}
        <div className="lg:col-span-6 p-5 sm:p-6 bg-[#13110f] flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <AlertTriangle
                  className={`w-4 h-4 shrink-0 ${
                    activeCell.severity === "red"
                      ? "text-garage-red-bright"
                      : "text-garage-cluster"
                  }`}
                />
                <span className="font-mono text-xs uppercase tracking-widest text-garage-cream">
                  {activeCell.lampLabel} · {activeCell.indonesianLabel}
                </span>
              </div>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-black/70 border border-garage-border text-garage-cluster">
                {activeChassis}
              </span>
            </div>

            <div className="bg-black/45 border border-garage-border rounded-sm p-3.5 space-y-1">
              <p className="font-mono text-[10px] uppercase tracking-widest text-garage-muted">
                Gejala yang Sering Dirasakan Pemilik:
              </p>
              <p className="text-xs sm:text-sm text-garage-sand leading-relaxed">
                {activeCell.symptoms}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-garage-cream/90 leading-relaxed">
              {activeCell.ehAction}
            </p>

            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-widest text-garage-cluster-soft flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5" />
                <span>Yang Dicek Tim EHRT Garage:</span>
              </p>
              <ul className="space-y-1.5">
                {activeCell.checks.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-garage-sand"
                  >
                    <CheckCircle2 className="w-4 h-4 text-garage-cluster shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-3 border-t border-garage-border">
            <a
              href={buildWhatsAppLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-xs sm:text-sm font-semibold px-4 py-3 rounded-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Konsultasi Keluhan Ini via WA</span>
            </a>

            <a
              href={activeCell.targetHref}
              className="inline-flex items-center justify-center gap-1.5 bg-garage-bg hover:bg-garage-card border border-garage-border text-garage-cream text-xs font-medium px-4 py-3 rounded-sm transition-colors shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5 text-garage-cluster" />
              <span>{activeCell.targetLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
