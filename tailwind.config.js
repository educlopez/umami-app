/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
        background: {
          light: "#ffffff",
          dark: "#0a0a0a",
        },
        card: {
          light: "#f5f5f5",
          dark: "#1a1a1a",
        },
      },
    },
  },
  plugins: [],
};
