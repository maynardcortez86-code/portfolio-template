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
      black: "#ECEEFF", // main text: light lavender on the dark indigo page
      white: "#F4F5FF", // near-white text on dark panels
      night: "#0B0C1C", // deep indigo for panels and the page
      gray: "#3D4178", // borders
      muted: "#A8ADDA", // secondary text
      orange: "#0B5CDB", // blue for fills (token name kept from template)
      red: "#D62839", // the human touch: results, people, contact. Use it sparingly
      rose: "#FF8F9B", // red for text on the dark page
      accent: "#8DB0FF", // blue for labels and links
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
