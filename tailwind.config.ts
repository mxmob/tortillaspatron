import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FBF8F3",
        sand: "#F3EDE3",
        gold: {
          DEFAULT: "#B8963E",
          light: "#D4B164",
          muted: "#C9A84C",
        },
        brand: {
          text: "#2D2318",
          mid: "#5C4E3C",
          light: "#8A7D6B",
          border: "#E8E0D4",
          "border-light": "#F0EBE3",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Cormorant Garamond", "serif"],
      },
      animation: {
        "scroll-pulse": "scrollPulse 2s infinite",
      },
      keyframes: {
        scrollPulse: {
          "0%, 100%": { opacity: "0.4", transform: "scaleY(1)" },
          "50%": { opacity: "1", transform: "scaleY(1.15)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
