import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        golden: '#C8963E',
        green: {
          dark: '#1B4332',
          medium: '#2D6A4F',
          light: '#52B788',
        },
        cream: '#FDF6EC',
        warmWhite: '#FAFAF7',
        darkBrown: '#2C1810',
      },
      fontFamily: {
        prompt: ['var(--font-prompt)', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
