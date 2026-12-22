/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1E4D3B",
        terracotta: "#C86D3B",
        cream: "#FAFAF7",
        sage: "#F0F4F1",
        charcoal: "#222826",
        mutedBorder: "#D6DFD9",
      },
      fontFamily: {
        en: ["Plus Jakarta Sans", "Inter", "sans-serif"],
        hi: ["Noto Sans Devanagari", "sans-serif"],
      },
    },
  },
  plugins: [],
}
