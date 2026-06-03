import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#1f0b4b",
        meteorite: "#3f1c6d",
        daisy: "#6a2a98",
        magenta: "#b5307e",
        strawberry: "#ff3d94",
        mint: "#74ffe1"
      },
      boxShadow: {
        neon: "0 0 34px rgba(255, 61, 148, 0.48)",
        glass: "0 24px 80px rgba(11, 3, 28, 0.55)"
      },
      borderRadius: {
        clay: "1.5rem"
      }
    }
  },
  plugins: []
};

export default config;
