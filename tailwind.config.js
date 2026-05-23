/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1B1F3B',
        'navy-light': '#252A50',
        amber: '#E8913A',
        'amber-muted': '#C97A2A',
        'rose-gold': '#D4878F',
        'rose-muted': '#C07078',
        stratosphere: '#FAF7F2',
        ink: '#0F1220',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 8vw, 8rem)', { lineHeight: '1.0', letterSpacing: '0.06em' }],
        'display-lg': ['clamp(2rem, 5vw, 5rem)', { lineHeight: '1.1' }],
      },
      backgroundImage: {
        'sunset-gradient': 'linear-gradient(105deg, #1B1F3B 0%, #2A2050 35%, #6B3A1F 70%, #E8913A 100%)',
        'amber-fade': 'linear-gradient(to right, #1B1F3B, #E8913A)',
        'card-overlay': 'linear-gradient(to top, rgba(11,14,35,0.96) 0%, rgba(11,14,35,0.5) 45%, transparent 80%)',
      },
      animation: {
        'scroll-line': 'scrollLine 1.8s cubic-bezier(0.45, 0, 0.55, 1) infinite',
        'badge-pulse': 'badgePulse 2.5s ease-in-out infinite',
        'fade-up': 'fadeUpIn 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        scrollLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(200%)' },
        },
        badgePulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        fadeUpIn: {
          from: { opacity: '0', transform: 'translateY(40px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'card-luxury': '0 32px 64px rgba(11, 14, 35, 0.18), 0 8px 16px rgba(11, 14, 35, 0.1)',
        'amber-glow': '0 0 40px rgba(232, 145, 58, 0.25)',
        'drawer': '0 -8px 32px rgba(11, 14, 35, 0.4)',
      },
      backdropBlur: {
        'xs': '4px',
      },
    },
  },
  plugins: [],
};