import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        garage: {
          bg: "#121110",
          surface: "#1B1917",
          card: "#24211E",
          border: "#34302B",
          cream: "#F4EFE6",
          sand: "#D6CEC0",
          muted: "#9A9184",
          red: "#C81E1E",
          "red-bright": "#E02424",
          "m-sky": "#008AC9",
          "m-navy": "#1C3F8C",
          "m-red": "#E11D48",
          amber: "#D97706",
          cluster: "#FF6B00",
          "cluster-soft": "#FF922B",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas)", "sans-serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-garage":
          "linear-gradient(to right, rgba(244,239,230,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,239,230,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
