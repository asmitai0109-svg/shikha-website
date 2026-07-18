/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F6F1E4",
        paper: "#FFFCF5",
        ink: "#161512",
        red: "#FF5A36",
        blue: "#1949D6",
        "ink-soft": "#57534A",
        line: "rgba(22, 21, 18, 0.12)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        archivo: ["var(--font-archivo)", "Archivo", "sans-serif"],
      },
    },
  },
  plugins: [],
};
