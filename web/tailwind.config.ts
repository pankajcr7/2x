import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
        xl: "2.5rem"
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1180px",
        "2xl": "1240px"
      }
    },
    extend: {
      colors: {
        brand: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
          950: "#022c22"
        },
        accent: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          800: "#9a3412",
          900: "#7c2d12"
        },
        ink: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
          950: "#0c0a09"
        }
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif"
        ],
        display: [
          "var(--font-inter)",
          "system-ui",
          "sans-serif"
        ],
        devanagari: [
          "var(--font-noto-devanagari)",
          "Noto Sans Devanagari",
          "sans-serif"
        ]
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(to right, rgba(15,118,110,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,118,110,0.06) 1px, transparent 1px)",
        "warm-radial":
          "radial-gradient(1200px 600px at 80% -10%, rgba(249,115,22,0.15), transparent 60%), radial-gradient(900px 500px at 0% 0%, rgba(16,185,129,0.18), transparent 60%)"
      },
      boxShadow: {
        soft: "0 1px 2px rgba(12,10,9,0.04), 0 4px 16px rgba(12,10,9,0.06)",
        glow: "0 10px 40px -10px rgba(4,120,87,0.45)"
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        }
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out both",
        marquee: "marquee 40s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
