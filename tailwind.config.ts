/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      black: "#EEEAE0", // light text color (dark theme; name kept from template)
      white: "#111214", // page background, ink (dark theme; name kept from template)
      gray: "#2A2D33", // borders on paper
      muted: "#A3A19B", // secondary text on paper
      orange: "#8DB0E0", // soft blue for fills (token name kept)
      accent: "#8DB0E0", // deeper blue for small text on paper
    },
    extend: {
      fontFamily: {
        grotesk: ["var(--font-grotesk)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
    },
  },
  plugins: [],
};
