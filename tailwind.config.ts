import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary: Brown/Olive from logo
        primary: {
          50: '#f5f1eb',
          100: '#e8ddd0',
          200: '#d1baa1',
          300: '#b8946f',
          400: '#9d7149',
          500: '#7d5a3a', // Main primary
          600: '#5c4a3a', // Dark brown/olive
          700: '#4a3728',
          800: '#3d2817',
          900: '#2a1d12',
        },
        // Secondary: Yellow/Gold from logo
        secondary: {
          50: '#fef9e7',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#d4a574', // Main secondary (golden-brown)
          600: '#c9a961', // Gold
          700: '#b8860b',
          800: '#9a7209',
          900: '#7c5d08',
        },
      },
    },
  },
  plugins: [],
};

export default config;

