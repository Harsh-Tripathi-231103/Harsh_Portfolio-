import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        muted: "hsl(var(--muted))",
        border: "hsl(var(--border))",
        card: "hsl(var(--card))",
        accent: {
          DEFAULT: "#60489C",
          soft: "#7D68B0"
        }
      },
      borderRadius: {
        card: "12px",
        hero: "16px"
      },
      boxShadow: {
        layer: "0 20px 45px rgba(14, 17, 26, 0.08)",
        soft: "0 8px 24px rgba(15, 17, 25, 0.08)"
      },
      spacing: {
        18: "4.5rem"
      },
      backgroundImage: {
        grid: "linear-gradient(to right, rgba(96,72,156,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(96,72,156,0.08) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
