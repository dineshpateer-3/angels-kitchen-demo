import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cocoa: "#2F2019",
        ganache: "#5A2E24",
        berry: "#B7374B",
        cream: "#FFF8EF",
        butter: "#F4C76C",
        sage: "#63715E"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(47, 32, 25, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
