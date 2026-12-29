/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#05070E",
        navy: {
          950: "#070B16",
          900: "#0B1121",
          800: "#111933",
          700: "#192447",
        },
        electric: {
          400: "#38BDF8",
          500: "#0EA5E9",
          600: "#2563EB",
        },
        cyber: {
          400: "#C084FC",
          500: "#A855F7",
          600: "#7C3AED",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      boxShadow: {
        "glow-blue": "0 0 32px -6px rgba(56, 189, 248, 0.35)",
        "glow-purple": "0 0 32px -6px rgba(168, 85, 247, 0.35)",
        "glass-panel": "0 20px 60px -24px rgba(5, 7, 14, 0.9)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.14), transparent 45%), radial-gradient(circle at 80% 15%, rgba(168, 85, 247, 0.14), transparent 42%)",
      },
    },
  },
  plugins: [],
};
