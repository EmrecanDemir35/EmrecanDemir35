/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
      },
      colors: {
        // Warm editorial base carried over from the MECENTRA house palette
        cream: '#FAF4EC',
        shell: '#F3E8DB',
        sand: '#EAD9C8',
        clay: '#D8B59F',
        mocha: '#B98C71',
        cocoa: '#6B4A38',
        espresso: '#2A1B14',
        ink: '#120A06',
        raspberry: '#E2415A',
        berry: '#8E1F38',
        blush: '#F6CFC6',
        // Accent tones pulled straight from the two signature looks
        navy: '#27324F',
        'navy-deep': '#161D30',
        gold: '#E8B53A',
        'gold-soft': '#F2C84B',
      },
      maxWidth: {
        edge: '90rem',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      boxShadow: {
        soft: '0 18px 60px -24px rgba(18, 10, 6, 0.45)',
        lift: '0 40px 110px -34px rgba(18, 10, 6, 0.6)',
        glow: '0 0 80px -10px rgba(232, 181, 58, 0.35)',
      },
      letterSpacing: {
        ultra: '0.4em',
      },
      transitionTimingFunction: {
        // Strong custom curves (per Emil Kowalski's design-engineering notes)
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'out-strong': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out-strong': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': { to: { transform: 'rotate(360deg)' } },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
      },
      animation: {
        marquee: 'marquee 36s linear infinite',
        'marquee-fast': 'marquee 22s linear infinite',
        floaty: 'floaty 7s ease-in-out infinite',
        'spin-slow': 'spin-slow 26s linear infinite',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
