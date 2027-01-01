import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Alexandria Variable", "Tahoma", "Arial", "sans-serif"],
      },
      colors: {
        primary: {
          50: "#EEF4FB",
          100: "#D9E6F6",
          200: "#B4CDEC",
          300: "#83ABDD",
          400: "#4C83CB",
          500: "#2166B8",
          600: "#1255A3",
          700: "#0F4688",
          800: "#0D3A70",
          900: "#0B2C56",
          950: "#071D3B",
        },
        leaf: {
          50: "#E8F7EF",
          100: "#CDEEDD",
          400: "#4CC38F",
          500: "#22A971",
          600: "#17825A",
          700: "#116A47",
        },
        mint: "#5BE3A4",
        ink: "#12294A",
        paper: "#F4F7FA",
      },
    },
  },
  plugins: [],
};
export default config;
