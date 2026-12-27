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
      gray: "#A9C6E6", // borders
      muted: "#38537B", // secondary text
      orange: "#0B5CDB", // blue for fills (token name kept from template)
      red: "#D62839", // the human touch: results, people, contact. Use it sparingly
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
