/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: "#D49B7D", 
    mocha: "#6A3E2C",     // deep brown
    cocoa: "#7F513E",     // warm chocolate
    sand: "#DFC3A2",      // soft beige
    latte: "#C0836A",     // light coffee brown
      }
    },
  },
  plugins: [],
}