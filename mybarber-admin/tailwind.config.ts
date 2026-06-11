import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // MyBarber Brand Colors - Direct values for better Tailwind support
        background: '#FAF7F2',
        foreground: '#2B2B2B',
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#2B2B2B',
        },
        popover: {
          DEFAULT: '#FFFFFF',
          foreground: '#2B2B2B',
        },
        primary: {
          DEFAULT: '#6F4E37',
          foreground: '#FFFFFF',
          dark: '#5A3D2B',
          light: '#8B6F47',
        },
        secondary: {
          DEFAULT: '#D9C3A5',
          foreground: '#2B2B2B',
        },
        muted: {
          DEFAULT: '#F5F2ED',
          foreground: '#4A4A4A',
        },
        accent: {
          DEFAULT: '#D9C3A5',
          foreground: '#2B2B2B',
          light: '#F0E6D8',
        },
        destructive: {
          DEFAULT: '#E57373',
          foreground: '#FFFFFF',
        },
        border: '#E8E0D5',
        input: '#FAF7F2',
        ring: '#6F4E37',
        success: '#4CAF50',
        warning: '#FFB74D',
        error: '#E57373',
        chart: {
          "1": '#6F4E37',
          "2": '#D9C3A5',
          "3": '#4CAF50',
          "4": '#FFB74D',
          "5": '#8B6F47',
        },
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '6px',
      },
      borderColor: {
        DEFAULT: '#E8E0D5',
      },
      fontFamily: {
        sans: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-oswald)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
