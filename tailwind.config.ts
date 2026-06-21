import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          DEFAULT: "#52432C",
          dark: "#3A2F1F",
          light: "#6B5840",
        },
        cream: {
          DEFAULT: "#FCEBD9",
          soft: "#FBF6EF",
        },
        beige: {
          DEFAULT: "#FCBC89",
        },
        amber: {
          DEFAULT: "#F89850",
        },
        orange: {
          DEFAULT: "#F58635",
          deep: "#E06B1F",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        warm: "0 20px 60px -15px rgba(82, 67, 44, 0.35)",
        card: "0 10px 30px -10px rgba(82, 67, 44, 0.25)",
      },
      backgroundImage: {
        "gradient-warm": "linear-gradient(135deg, #FCBC89 0%, #F89850 50%, #F58635 100%)",
        "gradient-coffee": "linear-gradient(180deg, rgba(58,47,31,0) 0%, rgba(58,47,31,0.95) 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
