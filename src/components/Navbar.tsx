"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, MessageCircle } from "lucide-react";
import { GARAGE_INFO, buildWhatsAppLink } from "@/data/garage";

const DESKTOP_LINKS = [
  { label: "Spesialisasi", href: "#spesialisasi", id: "spesialisasi" },
  { label: "Studio Warna", href: "#paint-studio", id: "paint-studio" },
  { label: "Seri BMW", href: "#chassis-guide", id: "chassis-guide" },
  { label: "Tentang", href: "#tentang", id: "tentang" },
  { label: "Layanan", href: "#layanan", id: "layanan" },
  { label: "Galeri", href: "#galeri", id: "galeri" },
  { label: "Lokasi", href: "#lokasi", id: "lokasi" },
];

const MOBILE_LINKS = [
  { label: "Spesialisasi & Before/After", href: "#spesialisasi" },
  { label: "Bedah Garapan E30", href: "#build-anatomy" },
  { label: "Studio Warna & Repaint", href: "#paint-studio" },
  { label: "Panduan Seri BMW", href: "#chassis-guide" },
  { label: "Tentang EHRT & Tim", href: "#tentang" },
  { label: "Layanan Lengkap", href: "#layanan" },
  { label: "Galeri 35mm", href: "#galeri" },
  { label: "FAQ Pelanggan", href: "#faq" },
  { label: "Lokasi & Konsultasi WA", href: "#lokasi" },
];

const SECTION_IDS = [
  "top",
  "spesialisasi",
  "build-anatomy",
  "paint-studio",
  "chassis-guide",
  "tentang",
  "layanan",
  "galeri",
  "faq",
  "lokasi",
];

function normalizeActiveNav(sectionId: string): string {
  if (sectionId === "build-anatomy") return "spesialisasi";
  if (sectionId === "faq") return "lokasi";
  return sectionId;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(normalizeActiveNav(visible[0].target.id));
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-garage-bg/95 backdrop-blur-md border-b border-garage-border shadow-xl shadow-black/40"
          : "bg-gradient-to-b from-black/85 via-black/45 to-transparent"
      }`}
    >
      {/* Thin BMW M-Heritage Accent Line */}
      <div className="h-[3px] w-full m-stripe" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px] py-2.5">
          {/* Brand */}
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-14 h-10 sm:w-16 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo/ehrt-logo.png"
                alt="Logo EHRT Garage"
                fill
                className="object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="font-display text-2xl sm:text-[26px] tracking-wider text-garage-cream block leading-none">
                {GARAGE_INFO.name}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-garage-sand/80 uppercase hidden sm:block mt-0.5">
                Est. {GARAGE_INFO.established} · Cibadak Sukabumi
              </span>
            </div>
          </a>

          {/* Desktop Nav with Scroll-Spy */}
          <nav className="hidden lg:flex items-center gap-6">
            {DESKTOP_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-garage-red after:transition-all ${
                    isActive
                      ? "text-garage-cream after:w-full"
                      : "text-garage-sand hover:text-garage-cream after:w-0 hover:after:w-full"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-all shadow-lg shadow-garage-red/25 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              className="lg:hidden p-2 rounded-sm border border-garage-border bg-garage-surface/80 text-garage-cream"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-garage-surface border-b border-garage-border px-4 pb-5 pt-2 space-y-1 max-h-[80vh] overflow-y-auto">
          {MOBILE_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-garage-cream hover:bg-garage-card rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 bg-garage-red text-white text-sm font-semibold px-4 py-3 rounded-sm"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Konsultasi via WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
