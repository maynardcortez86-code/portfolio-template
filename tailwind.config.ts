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
      black: "#0A2347", // main text, deep blue
      white: "#EFF6FD", // page background, pale ice blue
      gray: "#BFD6EE", // borders
      muted: "#46628A", // secondary text
      orange: "#0B5CDB", // blue for fills (token name kept from template)
      accent: "#0B5CDB", // blue for labels and links
    },
    extend: {
      fontFamily: {
        grotesk: ["var(--font-grotesk)", "sans-serif"],
        tech: ["var(--font-tech)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
