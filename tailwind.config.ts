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
        bg: {
          primary: "#08080E",
          secondary: "#111118",
          card: "#18181F",
        },
        gold: {
          200: "#EDD9A3",
          400: "#D4B76A",
          500: "#C9A84C",
        },
        text: {
          primary: "#F0EBE0",
          secondary: "#9E9080",
          muted: "#504A44",
        },
        ocean: "#0F2942",
        success: "#2A6049",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      fontSize: {
        "hero-desktop": ["68px", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "hero-mobile": ["38px", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
        "h2-desktop": ["44px", { lineHeight: "1.2" }],
        "h2-mobile": ["30px", { lineHeight: "1.25" }],
        "h3-desktop": ["26px", { lineHeight: "1.3" }],
        "h3-mobile": ["20px", { lineHeight: "1.35" }],
      },
      borderRadius: {
        card: "16px",
        btn: "8px",
      },
      boxShadow: {
        card: "0 8px 40px rgba(0,0,0,0.4)",
        "card-hover": "0 16px 60px rgba(0,0,0,0.5)",
        glow: "0 0 30px rgba(201,168,76,0.15)",
      },
      animation: {
        shimmer: "shimmer 2.5s ease-in-out infinite",
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
