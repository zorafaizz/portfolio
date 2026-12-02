import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090b",
        foreground: "#f4f4f5",
        surface: {
          DEFAULT: "#111113",
          hover: "#18181b",
          elevated: "#1c1c1f",
        },
        border: "rgba(255, 255, 255, 0.08)",
        "border-hover": "rgba(255, 255, 255, 0.18)",
        telemetry: {
          emerald: "#10b981",
          violet: "#8b5cf6",
          indigo: "#6366f1",
          amber: "#f59e0b",
          silver: "#e4e4e7",
          muted: "#a1a1aa",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Fredoka", "sans-serif"],
        sans: ["var(--font-sans)", "Bricolage Grotesque", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "pulse-subtle": "pulse-subtle 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float-slow": "float-slow 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
