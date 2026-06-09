import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#050711",
        foreground: "#f8fafc",
        muted: "#94a3b8",
        border: "rgba(148, 163, 184, 0.2)",
        primary: {
          DEFAULT: "#4f8cff",
          dark: "#2563eb"
        },
        violet: "#8b5cf6",
        whatsapp: "#22c55e",
        amber: "#f59e0b",
        rose: "#fb7185"
      },
      boxShadow: {
        glass: "0 24px 90px rgba(0, 0, 0, 0.38)",
        glow: "0 0 36px rgba(79, 140, 255, 0.25)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
