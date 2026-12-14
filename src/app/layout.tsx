import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { GARAGE_INFO } from "@/data/garage";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ehrtgarage.vercel.app"
  ),
  title: `${GARAGE_INFO.name} — Spesialis BMW Klasik, Convert, Restoration & Repaint | Sukabumi`,
  description:
    "EHRT Garage (Ega Hermawan Racing Team) di Cibadak, Sukabumi. Bengkel spesialis BMW (E30, E36, E46 & seri lainnya): Convert, Restoration, Repaint, Mesin, Kaki-Kaki & Diagnostik ECU.",
  keywords: [
    "EHRT Garage",
    "Ega Hermawan Racing Team",
    "Bengkel BMW Sukabumi",
    "Bengkel Spesialis BMW Cibadak",
    "Restorasi BMW E30",
    "Convert BMW E30",
    "Repaint BMW Sukabumi",
    "Bengkel BMW E36 E46 Sukabumi",
  ],
  openGraph: {
    title: `${GARAGE_INFO.name} — Spesialis BMW Klasik, Convert, Restoration & Repaint`,
    description: GARAGE_INFO.tagline,
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/images/workshop/e30-mtech-putih.jpg",
        width: 1600,
        height: 1280,
        alt: "BMW E30 M-Tech II Putih hasil garapan EHRT Garage di Cibadak, Sukabumi",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: GARAGE_INFO.name,
    alternateName: GARAGE_INFO.fullName,
    description: GARAGE_INFO.tagline,
    foundingDate: GARAGE_INFO.established,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya Karang Tengah, Cibadak",
      addressLocality: "Sukabumi",
      addressRegion: "Jawa Barat",
      addressCountry: "ID",
    },
    openingHours: "Mo-Sa 08:30-17:00",
    sameAs: [GARAGE_INFO.instagram, GARAGE_INFO.facebook],
  };

  return (
    <html
      lang="id"
      className={`${bebas.variable} ${jakarta.variable} ${mono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-garage-bg text-garage-cream"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        {/* Subtle 35mm Analog Film Grain Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[55] film-grain-overlay opacity-[0.045] mix-blend-overlay"
        />
      </body>
    </html>
  );
}
