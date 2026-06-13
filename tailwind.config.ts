import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Premium industrial palette — near-black canvas, white type, single yellow accent.
        // Token NAMES are preserved so every component re-skins automatically:
        //   background/surface/card = layered blacks · ink* = white type scale · accent = yellow
        background: "#0A0A0A",
        surface: "#141414",
        card: "#1A1A1A",
        ink: {
          DEFAULT: "#FFFFFF",
          secondary: "#B5B5B5",
          muted: "#8A8A8A",
          prose: "#C9C9C9",
        },
        line: "#2A2A2A",
        accent: {
          DEFAULT: "#FFD100",
          light: "#FFDE40",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          dark: "#1DA851",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "82rem",
      },
      letterSpacing: {
        label: "0.18em",
        tightest: "-0.04em",
      },
      boxShadow: {
        soft: "0 28px 70px -28px rgba(0, 0, 0, 0.75)",
        card: "0 18px 50px -22px rgba(0, 0, 0, 0.65)",
        glow: "0 0 0 1px rgba(255, 209, 0, 0.35), 0 18px 50px -22px rgba(255, 209, 0, 0.18)",
      },
      backgroundImage: {
        "hairline-grid":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
