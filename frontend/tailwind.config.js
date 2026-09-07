/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Polar Glacier Palette
        polar: {
          50: '#F5F8FA',    // Light background
          100: '#EBF1F6',   // Light subtle surface / borders
          200: '#D5E1EB',   // Light border
          300: '#B0C5D6',
          400: '#839DB2',   // Dark muted text
          500: '#5A7285',   // Light secondary text
          600: '#3D5263',
          700: '#273846',
          800: '#17232E',   // Dark border
          850: '#131E2A',   // Dark card surface
          900: '#0E1721',   // Dark secondary surface
          950: '#091017',   // Dark background
        },
        // Single Confident Accent: Muted Cyan-Teal
        cyanTeal: {
          DEFAULT: '#0E8388',
          hover: '#0B6E72',
          light: '#2E9DA2',
          dark: '#1EADC1',
          glow: 'rgba(30, 173, 193, 0.25)',
          muted: 'rgba(14, 131, 136, 0.12)',
        },
        // Polar Status Accents
        status: {
          nominal: '#059669',    // Glacial Emerald (Nominal)
          warning: '#D97706',    // Polar Amber (Warning / Blizzard)
          critical: '#DC2626',   // Storm Red (Fault / Alert)
          info: '#0284C7',       // Arctic Sky (Informational)
        },
        // Energy Source Identifiers
        energy: {
          solar: '#D98E2A',      // Warm solar amber
          wind: '#0E8388',       // Polar teal
          battery: '#059669',    // Emerald
          generator: '#64748B',  // Slate steel
          grid: '#7C3AED',       // Bus
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'Monaco', 'Courier New', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 2px 8px -2px rgba(15, 23, 42, 0.06)',
        'card-dark': '0 2px 12px -2px rgba(0, 0, 0, 0.35)',
      }
    },
  },
  plugins: [],
}
