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
      black: "#EDF7F1", // main text: soft white on the forest green page
      white: "#F6FBF8", // near-white text on dark panels
      night: "#0A1A12", // deep forest green for panels and the page
      gray: "#2B5240", // borders
      muted: "#A8C9B8", // secondary text
      orange: "#1F78C8", // blue for fills (token name kept from template)
      red: "#D62839", // the human touch: results, people, contact. Use it sparingly
      rose: "#FF8F9B", // red for text on the dark page
      accent: "#9CD8FF", // blue for labels and links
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
