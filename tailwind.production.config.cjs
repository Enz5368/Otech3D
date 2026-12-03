/* global module */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./final/index.html"],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        surface: "#f5f5f7",
        ink: "#1d1d1f",
        brand: { amber: "#0071e3", amberDark: "#0077ed", cyan: "#0071e3" },
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "SF Pro Text", "Inter", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      keyframes: {
        loadbar: { "0%": { transform: "translateX(-100%)" }, "100%": { transform: "translateX(600%)" } },
      },
      animation: { loadbar: "loadbar 1.1s ease-in-out infinite" },
    },
  },
  plugins: [],
};
