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
        primary: "#071426",
        secondary: "#6DD6E8",
        dimWhite: "rgba(220, 229, 236, 0.78)",
        dimBlue: "rgba(109, 214, 232, 0.12)",
        // E-Summit '27 Design System Tokens
        summit: {
          midnight: "#071426",
          deep: "#102D4A",
          navy: "#102D4A",
          ocean: "#1C5275",
          ice: "#BFE8F2",
          cyan: "#6DD6E8",
          mist: "#F4F8FB",
          cloud: "#C8D5E0",
          silver: "#C8D5E0",
          gold: "#F4BD43",
          ink: "#080B10",
        },
        // Legacy token aliases harmonized to E-Summit '27 palette
        darkBase: "#071426",
        darkSecondary: "#102D4A",
        darkNavy: "#1C5275",
        electricBlue: "#6DD6E8",
        deepElectric: "#1C5275",
        accentIndigo: "#6DD6E8",
        deepIndigo: "#1C5275",
        subtleViolet: "#F4BD43",
        textLight: "#F4F8FB",
        textMuted: "#C8D5E0",
      },
      fontFamily: {
        space: ['var(--font-space)', '"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        jakarta: ['var(--font-space)', '"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        inter: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        Montserrat: ['var(--font-space)', '"Space Grotesk"', 'Inter', 'sans-serif'],
        OpenSans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        Poppins: ['var(--font-space)', '"Space Grotesk"', 'Inter', 'sans-serif'],
        NunitoSans: ['var(--font-inter)', 'Inter', 'sans-serif'],
        aquire: ['Aquire', 'var(--font-space)', 'sans-serif'],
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