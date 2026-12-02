/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#ffffff',
          900: '#ffffff',
          850: '#f8fafc',
          800: '#ffffff',
          700: '#f1f5f9',
          600: '#e2e8f0',
          500: '#cbd5e1',
          400: '#64748b',
          300: '#475569',
          200: '#334155',
          100: '#1e293b',
        },
        heading: '#07101f',
        onsignal: '#07101f',
        signal: { DEFAULT: '#22d3ee', deep: '#0891b2', blue: '#3b82f6', ink: '#0e7490' },
        amber: { signal: '#f5a524' },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      borderRadius: { ax: '3px' },
    },
  },
  plugins: [],
}
