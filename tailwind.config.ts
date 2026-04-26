import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dalal: {
          green: {
            DEFAULT: "#1B5E3B",
            light: "#2D7A52",
            dark: "#0F3D26",
          },
          gold: {
            DEFAULT: "#C9A84C",
            light: "#D4BC7A",
            dark: "#A07830",
          },
          offwhite: "#F8F6F0",
          charcoal: "#2D2D2D",
        },
      },
      fontFamily: {
        arabic: ["'Noto Sans Arabic'", "sans-serif"],
        sans: ["'Noto Sans Arabic'", "'Inter'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-hero": "linear-gradient(135deg, #0F3D26 0%, #1B5E3B 50%, #2D7A52 100%)",
        "gradient-gold": "linear-gradient(135deg, #A07830 0%, #C9A84C 50%, #D4BC7A 100%)",
        "gradient-card": "linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(248,246,240,0.9) 100%)",
      },
      boxShadow: {
        card: "0 4px 24px rgba(27, 94, 59, 0.08), 0 1px 4px rgba(0,0,0,0.04)",
        "card-hover": "0 12px 40px rgba(27, 94, 59, 0.16), 0 4px 16px rgba(0,0,0,0.08)",
        gold: "0 4px 20px rgba(201, 168, 76, 0.25)",
        deep: "0 20px 60px rgba(15, 61, 38, 0.15)",
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
        "4xl": "32px",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        float: "float 3s ease-in-out infinite",
        "pulse-gold": "pulse-gold 2s ease-in-out infinite",
        shimmer: "shimmer 1.4s infinite",
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 168, 76, 0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(201, 168, 76, 0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
