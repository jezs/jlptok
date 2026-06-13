import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0f172a',
          1: '#1e293b',
          2: '#334155',
          3: '#475569',
        },
        accent: {
          DEFAULT: '#e11d48',
          dim: '#9f1239',
          glow: 'rgba(225,29,72,0.25)',
        },
        gold: '#f59e0b',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans JP', 'system-ui', 'sans-serif'],
        jp: ['Noto Sans JP', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp: { from: { transform: 'translateY(12px)', opacity: '0' }, to: { transform: 'translateY(0)', opacity: '1' } },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(225,29,72,0)' },
          '50%': { boxShadow: '0 0 20px 4px rgba(225,29,72,0.35)' },
        },
      },
      screens: { xs: '375px' },
      borderRadius: { '2xl': '1rem', '3xl': '1.5rem' },
      spacing: { safe: 'env(safe-area-inset-bottom)' },
    },
  },
  plugins: [],
} satisfies Config
