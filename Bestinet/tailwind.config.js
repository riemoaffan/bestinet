/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gov: {
          navy: "#1C2B5E",
          blue: "#234B8A",
          light: "#2E5EA6",
          accent: "#C8A951",
          gold: "#D4AF37",
          cream: "#F8F6F0",
          pale: "#EEF1F7",
          border: "#D1D5DB",
          text: "#1F2937",
          muted: "#6B7280",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
