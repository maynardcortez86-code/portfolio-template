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
      black: "#14233B", // main text, deep navy
      white: "#F6F8FB", // page background, soft cool white
      gray: "#D3DBE6", // borders
      muted: "#52607A", // secondary text
      orange: "#1F5FBF", // blue for buttons and fills (token name kept from template)
      accent: "#1F5FBF", // blue for accent words and labels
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
