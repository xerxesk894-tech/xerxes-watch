import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      colors: {
        obsidian: "#050505",
        titanium: "#24272a",
        chrome: "#cbd0d6",
        aureate: "#9f7b39",
        ember: "#d0a451"
      },
      boxShadow: {
        auric: "0 0 40px rgba(208, 164, 81, 0.28)",
        glass: "0 24px 90px rgba(0, 0, 0, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
