/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0E13",
        surface: "#121820",
        surface2: "#1A222C",
        border: "#232C38",
        borderLight: "#2E3948",
        text: "#EAEEF3",
        textMuted: "#8291A3",
        textFaint: "#4B5563",
        cyanA: "#29D3C6",
        amberA: "#FF9F43",
        greenA: "#34D399",
        redA: "#F87171",
        purpleA: "#A78BFA",
        blueA: "#38BDF8",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
