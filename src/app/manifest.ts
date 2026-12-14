import type { MetadataRoute } from "next";
import { GARAGE_INFO } from "@/data/garage";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${GARAGE_INFO.name} — Spesialis BMW Klasik, Convert, Restoration & Repaint`,
    short_name: GARAGE_INFO.name,
    description: GARAGE_INFO.tagline,
    start_url: "/",
    display: "standalone",
    background_color: "#141210",
    theme_color: "#141210",
    icons: [
      {
        src: "/icon.png",
        sizes: "128x128",
        type: "image/png",
      },
    ],
  };
}
