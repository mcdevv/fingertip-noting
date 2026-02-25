/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './data/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontSize: {
        // Golden Ratio scale from 18px base (×1.618)
        'phi-xs': ['0.618rem', { lineHeight: '1rem' }],     // ~11px
        'phi-sm': ['0.786rem', { lineHeight: '1.2rem' }],   // ~14px (1/φ × base ≈ 0.618, mid-step)
        'phi-base': ['1rem', { lineHeight: '1.5rem' }],     // 18px
        'phi-lg': ['1.618rem', { lineHeight: '2.2rem' }],   // ~29px
        'phi-xl': ['2.618rem', { lineHeight: '3.2rem' }],   // ~47px
      },
      spacing: {
        // Golden Ratio spacing helpers
        'phi-1': '0.382rem',   // ~7px — minor
        'phi-2': '0.618rem',   // ~11px — minor complement
        'phi-3': '1rem',       // 18px — base
        'phi-4': '1.618rem',   // ~29px — major
        'phi-5': '2.618rem',   // ~47px — large
      },
    },
  },
  plugins: [],
}
