import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        springRed: '#C1121F',
        springGold: '#F4A261'
      }
    },
  },
  plugins: [],
} satisfies Config
