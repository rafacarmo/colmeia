import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: 'oklch(0.971 0.012 95)',
        'paper-2': 'oklch(0.945 0.015 92)',
        ink: 'oklch(0.205 0.012 110)',
        'ink-soft': 'oklch(0.38 0.012 110)',
        honey: 'oklch(0.80 0.135 78)',
        'honey-deep': 'oklch(0.70 0.145 64)',
        hemp: 'oklch(0.60 0.075 142)',
      },
      fontFamily: {
        display: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        body: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        shell: '1240px',
      },
      boxShadow: {
        card: '0 1px 2px oklch(0.205 0.012 110 / 0.06), 0 12px 32px oklch(0.205 0.012 110 / 0.08)',
        'card-hover': '0 2px 4px oklch(0.205 0.012 110 / 0.08), 0 24px 48px oklch(0.205 0.012 110 / 0.14)',
        float: '0 18px 50px oklch(0.205 0.012 110 / 0.22)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        marquee: 'marquee 26s linear infinite',
        'fade-up': 'fade-up 0.6s ease both',
        'fade-in': 'fade-in 0.3s ease both',
      },
    },
  },
  plugins: [],
}

export default config
