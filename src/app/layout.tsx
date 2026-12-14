import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FAQ_ITEMS, GARAGE_INFO, SERVICES, SITE_URL } from "@/data/garage";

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

const SITE_TITLE = `${GARAGE_INFO.name} — Spesialis BMW Klasik, Convert, Restoration & Repaint | Sukabumi`;
const SITE_DESCRIPTION =
  "EHRT Garage (Ega Hermawan Racing Team) di Cibadak, Sukabumi. Bengkel spesialis BMW (E30, E36, E46, E34, E39 & seri BMW lainnya): Convert, Restoration, Repaint, Mesin, Kaki-Kaki & Diagnostik ECU.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${GARAGE_INFO.name}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: GARAGE_INFO.name,
  authors: [{ name: GARAGE_INFO.fullName, url: SITE_URL }],
  creator: GARAGE_INFO.fullName,
  publisher: GARAGE_INFO.name,
  category: "Automotive",
  keywords: [
    "EHRT Garage",
    "Ega Hermawan Racing Team",
    "Bengkel BMW Sukabumi",
    "Bengkel Spesialis BMW Cibadak",
    "Bengkel BMW Jawa Barat",
    "Restorasi BMW E30",
    "Convert BMW E30 M-Tech",
    "Repaint BMW Klasik",
    "Bengkel BMW E36 E46 Sukabumi",
    "Tune Up & Diagnostik ECU BMW",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: `${GARAGE_INFO.name} — Spesialis BMW Klasik, Convert, Restoration & Repaint`,
    description: GARAGE_INFO.tagline,
    url: SITE_URL,
    siteName: GARAGE_INFO.name,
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
  twitter: {
    card: "summary_large_image",
    title: `${GARAGE_INFO.name} — Spesialis BMW Klasik, Convert, Restoration & Repaint`,
    description: GARAGE_INFO.tagline,
    images: ["/images/workshop/e30-mtech-putih.jpg"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const autoRepairId = `${SITE_URL}/#autorepair`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AutoRepair",
        "@id": autoRepairId,
        name: GARAGE_INFO.name,
        alternateName: GARAGE_INFO.fullName,
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo/ehrt-logo.png`,
        image: [
          `${SITE_URL}/images/workshop/e30-mtech-putih.jpg`,
          `${SITE_URL}/images/workshop/fasad-bambu.jpg`,
        ],
        description: SITE_DESCRIPTION,
        foundingDate: GARAGE_INFO.established,
        telephone: `+${GARAGE_INFO.whatsappNumber}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Raya Karang Tengah, Cibadak",
          addressLocality: "Sukabumi",
          addressRegion: "Jawa Barat",
          addressCountry: "ID",
        },
        hasMap: GARAGE_INFO.mapsUrl,
        openingHours: "Mo-Sa 08:30-17:00",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "08:30",
            closes: "17:00",
          },
        ],
        areaServed: [
          "Sukabumi",
          "Cibadak",
          "Bogor",
          "Jakarta",
          "Bandung",
          "Jawa Barat",
        ],
        knowsAbout: [
          "BMW E30",
          "BMW E36",
          "BMW E46",
          "BMW E34",
          "BMW E39",
          "Restorasi BMW Klasik",
          "Convert Bodi BMW",
          "Repaint & Detailing BMW",
          "Diagnostik ECU BMW",
        ],
        makesOffer: SERVICES.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.shortDesc,
          },
        })),
        sameAs: [
          GARAGE_INFO.instagram,
          GARAGE_INFO.facebook,
          GARAGE_INFO.tiktok,
          GARAGE_INFO.shopee,
          GARAGE_INFO.tokopedia,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${GARAGE_INFO.name} — Bengkel Spesialis BMW Cibadak, Sukabumi`,
        inLanguage: "id-ID",
        publisher: {
          "@id": autoRepairId,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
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
