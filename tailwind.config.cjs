/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        light: {
          100: "#f1f5f9",
          200: "#cbd5e1",
          300: "#64748b",
          400: "#475569",
          500: "#334155",
          600: "#1e293b",
          700: "#0f172a",
          800: "#080d1a",
          900: "#020617",
        },
        dark: {
          100: "#334155",
          200: "#1e293b",
          300: "#0f172a",
          400: "#080d1a",
          500: "#020617",
        },
      },
      fontFamily: {
        Poppins: "Poppins",
      },
    },
  },
  plugins: [],
};
