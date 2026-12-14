"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Expand,
  Film,
  X,
} from "lucide-react";
import { GALLERY_ITEMS, GalleryItem } from "@/data/garage";

const CATEGORIES: Array<{
  value: "Semua" | GalleryItem["category"];
  label: string;
}> = [
  { value: "Semua", label: "Semua" },
  { value: "Karya & Hasil Jadi", label: "Karya Jadi" },
  { value: "Proses Garasi", label: "Proses Garasi" },
  { value: "Koleksi Part & Velg", label: "Part & Velg" },
  { value: "Fasilitas & Tim", label: "Fasilitas & Tim" },
];

function formatFrameCode(idx: number): string {
  return `${String(idx + 1).padStart(2, "0")}A`;
}

export default function GallerySection() {
  const [filter, setFilter] = useState<"Semua" | GalleryItem["category"]>(
    "Semua"
  );
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredItems =
    filter === "Semua"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const isCollapsed =
    filter === "Semua" && !showAll && filteredItems.length > 5;
  const visibleItems = isCollapsed ? filteredItems.slice(0, 5) : filteredItems;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIdx, visibleItems.length]);

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || lightboxIdx === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff < 0) {
      setLightboxIdx((lightboxIdx + 1) % visibleItems.length);
    } else {
      setLightboxIdx(
        (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
      );
    }
  };

  return (
    <section
      id="galeri"
      className="py-20 lg:py-24 bg-garage-surface border-b border-garage-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] uppercase text-garage-red-bright mb-2 flex items-center gap-2">
              <Film className="w-4 h-4" />
              <span>07 // Arsip Film 35mm Garasi</span>
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-wide text-garage-cream">
              GALERI BENGKEL &amp; PENGERJAAN
            </h2>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap gap-2 lg:shrink-0">
            {CATEGORIES.map((cat) => {
              const active = filter === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => {
                    setFilter(cat.value);
                    setShowAll(false);
                    setLightboxIdx(null);
                  }}
                  className={`font-mono text-[11px] sm:text-xs px-3 py-2 rounded-sm border transition-all whitespace-nowrap ${
                    active
                      ? "bg-garage-red border-garage-red text-white"
                      : "bg-garage-bg border-garage-border text-garage-sand hover:border-garage-sand/60"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 35mm Contact Sheet Strip Wrapper */}
        <div className="bg-[#0b0a09] border border-garage-border rounded-sm overflow-hidden shadow-2xl">
          {/* Top Film Roll Header + Sprocket Strip */}
          <div className="flex items-center justify-between px-4 py-2 bg-[#0b0a09] border-b border-garage-border/60 font-mono text-[10px] tracking-[0.2em] text-garage-cluster-soft uppercase">
            <span>EHRT 400TX · ARSIP GARASI CIBADAK</span>
            <span className="hidden sm:inline">
              {visibleItems.length} FOTO DITAMPILKAN · FILM 35MM
            </span>
          </div>
          <div className="h-4 w-full film-sprocket border-b border-garage-border/60" />

          {/* Film Frames Grid */}
          <div className="p-3 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#0b0a09]">
            {visibleItems.map((item, idx) => {
              const frameCode = formatFrameCode(idx);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative h-full flex flex-col overflow-hidden rounded-sm border border-[#2a2621] bg-[#13110f] text-left focus:outline-none focus:ring-2 focus:ring-garage-cluster transition-colors hover:border-garage-cluster/60 ${
                    idx === 0 && filter === "Semua"
                      ? "sm:col-span-2 lg:col-span-2"
                      : ""
                  }`}
                >
                  {/* Negative Edge Metadata Top */}
                  <div className="w-full px-3 py-1.5 flex items-center justify-between bg-[#0e0c0b] border-b border-[#24201c] font-mono text-[10px] tracking-widest shrink-0">
                    <span className="text-garage-cluster font-semibold">
                      ▶ {frameCode}
                    </span>
                    <span className="text-garage-muted uppercase truncate ml-2">
                      {item.category}
                    </span>
                  </div>

                  {/* Image Container */}
                  <div
                    className={`relative w-full flex-1 overflow-hidden ${
                      idx === 0 && filter === "Semua"
                        ? "aspect-[16/10] sm:aspect-[16/9]"
                        : "aspect-square"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      sizes={
                        idx === 0 && filter === "Semua"
                          ? "(max-width: 1024px) 100vw, 66vw"
                          : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      }
                      style={{
                        objectPosition: item.objectPosition ?? "50% 58%",
                      }}
                      className="object-cover film-grade group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                    <div className="absolute top-3 right-3 p-2 rounded-sm bg-black/70 border border-garage-border text-garage-cream opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5">
                      <h3 className="font-display text-2xl tracking-wide text-garage-cream">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-garage-sand/90 line-clamp-2 mt-0.5">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Sprocket Strip */}
          <div className="h-4 w-full film-sprocket border-t border-garage-border/60" />
        </div>

        {/* Show All / Collapse Toggle when filter is "Semua" */}
        {filter === "Semua" && filteredItems.length > 5 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-garage-bg border border-garage-border hover:border-garage-cluster text-sm font-mono text-garage-cream transition-all"
            >
              {showAll ? (
                <>
                  <ChevronUp className="w-4 h-4 text-garage-cluster" />
                  <span>Ringkas Galeri</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4 text-garage-cluster" />
                  <span>
                    Lihat Semua {filteredItems.length} Foto Garasi (+
                    {filteredItems.length - 5} foto lagi)
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* 35mm Slide Viewer Lightbox Modal rendered via Portal above all fixed HUDs */}
      {activePhoto &&
        lightboxIdx !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] bg-black/94 backdrop-blur-md flex items-center justify-center p-3 sm:p-4"
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-5xl w-full bg-[#0b0a09] border border-garage-border rounded-sm overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-3 w-full film-sprocket border-b border-garage-border/60" />
              <div className="flex items-center justify-between px-4 py-3 border-b border-garage-border bg-garage-bg">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] text-garage-cluster uppercase tracking-widest">
                    FRAME {formatFrameCode(lightboxIdx)} · {activePhoto.category}{" "}
                    ({lightboxIdx + 1}/{visibleItems.length})
                  </span>
                  <h4 className="font-display text-2xl text-garage-cream leading-none mt-0.5 truncate">
                    {activePhoto.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Tutup foto"
                  className="p-2 rounded-sm border border-garage-border hover:bg-garage-card text-garage-cream shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                className="relative w-full h-[56vh] sm:h-[68vh] bg-black touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  fill
                  className="object-contain"
                />

                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + visibleItems.length) %
                        visibleItems.length
                    )
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-sm bg-black/75 border border-garage-border text-garage-cream hover:bg-garage-cluster hover:text-black transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % visibleItems.length)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-sm bg-black/75 border border-garage-border text-garage-cream hover:bg-garage-cluster hover:text-black transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 py-3.5 bg-garage-bg border-t border-garage-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="text-sm text-garage-sand">{activePhoto.caption}</p>
                <span className="font-mono text-[10px] text-garage-muted uppercase shrink-0">
                  Geser / Klik Panah
                </span>
              </div>
              <div className="h-3 w-full film-sprocket border-t border-garage-border/60" />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
