/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: "#FAF7F2",
        ink: {
          DEFAULT: "#1C2024",
          soft: "#3A3F45",
        },
        surface: {
          dark: "#1B2127",
          darkcard: "#222932",
        },
        accent: {
          amber: "#E2A33D",
          teal: "#3E8E8E",
          sage: "#5F9272",
          coral: "#D9695A",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
