import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#0a0a0a",
        panel: "#111111",
        panelAlt: "#171717",
        line: "rgba(255,255,255,0.08)",
        accent: "#d4ff3f",
        gold: "#d0a34a",
        text: "#f5f5f5",
        muted: "#9ca3af"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(212,255,63,0.15), 0 18px 80px rgba(212,255,63,0.12)",// glow (0mx 1px 9px 8px 30 rgba(48 , 215 , 63 , 12))
        panel: "0 18px 48px rgba(0, 0, 0, 0.35)"
      },
      backgroundImage: {
        mesh:
          "radial-gradient(circle at top left, rgba(212,255,63,0.15), transparent 30%), radial-gradient(circle at top right, rgba(208,163,74,0.12), transparent 25%), linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0))"
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseSoft: "pulseSoft 2.8s ease-in-out infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" }
        }
      }
    }
  },
  plugins: []
};

export default config;
