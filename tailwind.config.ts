import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "var(--color-primary)",
          dark: "var(--color-dark)",
          light: "var(--color-light)",
          accent: "var(--color-accent)",
        },
        stone2: "var(--stone)",
        line: "var(--line)",
        muted: "var(--muted)",
        wa: "#128C4A",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
