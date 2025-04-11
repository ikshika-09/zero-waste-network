// tailwind.config.js
const colors = require("tailwindcss/colors"); // Import default colors

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Ensure this covers all component/page files
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.orange[500], // #f97316
        "primary-hover": colors.orange[600], // #ea580c
        dark: {
          DEFAULT: "#111827", // gray-900
          light: "#1F2937", // gray-800
          lighter: "#374151", // gray-700
        },
        light: {
          DEFAULT: "#F9FAFB", // gray-50
          medium: "#D1D5DB", // gray-300
          dark: "#9CA3AF", // gray-400
        },
        // Keep other standard colors if needed
        white: colors.white,
        black: colors.black,
        transparent: "transparent",
        // Add specific reds/yellows/greens if needed for alerts, else use Tailwind defaults
        red: colors.red,
        yellow: colors.yellow,
        green: colors.green,
      },
      fontFamily: {
        sans: [
          "Inter", // Ensure 'Inter' is loaded (e.g., via Google Fonts or local import)
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          '"Noto Sans"',
          "sans-serif",
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
      animation: {
        "fade-in": "fade-in 0.5s ease-out forwards",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [
    // Consider adding '@tailwindcss/forms' if you want default form styling reset
    // require('@tailwindcss/forms'),
  ],
};
