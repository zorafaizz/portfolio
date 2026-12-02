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
        background: "#07090d",
        foreground: "#f1f5f9",
        surface: {
          DEFAULT: "#0d1117",
          hover: "#141a23",
          elevated: "#1b2330",
        },
        border: "rgba(226, 232, 240, 0.08)",
        "border-hover": "rgba(226, 232, 240, 0.18)",
        telemetry: {
          cyan: "#38bdf8",
          frost: "#7dd3fc",
          chrome: "#cbd5e1",
          amber: "#f59e0b",
          silver: "#f1f5f9",
          muted: "#64748b",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Plus Jakarta Sans", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Open Sans", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        "pulse-subtle": "pulse-subtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
