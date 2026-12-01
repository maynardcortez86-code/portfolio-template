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
      white: "#F6F4EF", // paper
      gray: "#D9D5CB", // borders on paper
      muted: "#5B5A57", // secondary text on paper
      orange: "#FF5A36", // accent for fills
      accent: "#C2381A", // accent for small text on paper (contrast)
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
