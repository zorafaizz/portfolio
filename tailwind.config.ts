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
        background: "#101114",
        foreground: "#DEDDD5",
        graphite: "#101114",
        gunmetal: "#26282D",
        bone: "#DEDDD5",
        crimson: {
          DEFAULT: "#C72E36",
          bright: "#E04D55",
          deep: "#A32027",
        },
        titanium: "#A6AFB9",
        surface: {
          DEFAULT: "#181A1F",
          hover: "#26282D",
          elevated: "#2E3138",
        },
        border: "rgba(166, 175, 185, 0.16)",
        "border-hover": "rgba(222, 221, 213, 0.28)",
        telemetry: {
          crimson: "#C72E36",
          emerald: "#E04D55",
          amber: "#DEDDD5",
          silver: "#DEDDD5",
          muted: "#A6AFB9",
        },
      },
      fontFamily: {
        display: ["var(--font-sans)", "Satoshi", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "Satoshi", "system-ui", "sans-serif"],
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
