import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "1.75rem",
        lg: "2.25rem",
        xl: "3rem"
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1200px",
        "2xl": "1320px"
      }
    },
    extend: {
      colors: {
        // Warm paper background — like a Government of India circular printed
        // on cheap office paper. Three values, no more.
        paper: {
          50: "#fbf6e9",
          100: "#f7efd9",
          200: "#f4ecd8",
          300: "#ecdfbf",
          400: "#dac79a"
        },
        // Single accent — a vermillion close to a court seal / kumkum.
        seal: {
          50: "#fbe9e3",
          100: "#f4cdc0",
          200: "#e6a08c",
          300: "#d27a5d",
          400: "#c4593b",
          500: "#b04025",
          600: "#92301a",
          700: "#742214",
          800: "#581710"
        },
        ink: {
          50: "#f5f1e6",
          100: "#e7e0cf",
          200: "#cfc6b3",
          300: "#a89e88",
          400: "#7d735f",
          500: "#5b5240",
          600: "#403828",
          700: "#2c2618",
          800: "#1f1a10",
          900: "#13100a",
          950: "#0a0805"
        }
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif"
        ],
        serif: [
          "var(--font-fraunces)",
          "Iowan Old Style",
          "Charter",
          "Georgia",
          "serif"
        ],
        devanagari: [
          "var(--font-noto-serif-devanagari)",
          "Noto Serif Devanagari",
          "serif"
        ]
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        wobble: {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
