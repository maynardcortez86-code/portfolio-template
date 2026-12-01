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
      black: "#111214", // ink
      white: "#EEEAE0", // paper
      gray: "#D2CDC0", // borders on paper
      muted: "#5B5A57", // secondary text on paper
      orange: "#8DB0E0", // soft blue for fills (token name kept)
      accent: "#2E5A94", // deeper blue for small text on paper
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
