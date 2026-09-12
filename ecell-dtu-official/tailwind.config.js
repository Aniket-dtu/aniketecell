/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00040f",
        secondary: "#00f6ff",
        dimWhite: "rgba(255, 255, 255, 0.7)",
        dimBlue: "rgba(9, 151, 124, 0.1)",
        // New Premium Design System Tokens
        darkBase: "#030305",
        darkSecondary: "#080A12",
        darkNavy: "#0B1020",
        electricBlue: "#3B82F6",
        deepElectric: "#2563EB",
        accentIndigo: "#6366F1",
        deepIndigo: "#4F46E5",
        subtleViolet: "#7C3AED",
        textLight: "#F5F5F7",
        textMuted: "#A1A1AA",
      },
      fontFamily: {
        jakarta: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
        inter: ['var(--font-inter)', 'Inter', 'sans-serif'],
        Montserrat: ['Montserrat', 'sans-serif'],
        OpenSans: ['Open Sans', 'sans-serif'],
        Poppins: ['Poppins', 'sans-serif'],
        NunitoSans: ['Nunito Sans', 'sans-serif'],
        aquire: ['Aquire', 'sans-serif'],
      },
    },
     screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
  plugins: [],
}