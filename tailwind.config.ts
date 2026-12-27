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
      orange: "#85CED1", // Aqua Splash, highlight fills (token name kept from template). Use dark text on it.
      accent: "#17656E", // deep aqua for small text on the pale background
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
