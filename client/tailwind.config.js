
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#16324F",
        secondary: "#E6A15C",
        light: "#F3F7FA",
        brand: {
          DEFAULT: "#E6A15C",
          dark: "#C7853D",
          light: "#FFF2DF",
        },
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },

      keyframes: {
        marquee: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },
      },
    },
  },
  plugins: [],
};
