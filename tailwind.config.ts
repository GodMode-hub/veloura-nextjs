import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        sand: '#faf7f2',
        stoneWarm: '#efe8dd',
        terracotta: '#c2593f',
        ink: '#1c1917'
      }
    }
  },
  plugins: []
};

export default config;
