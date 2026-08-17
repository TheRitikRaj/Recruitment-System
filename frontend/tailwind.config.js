/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#182437',
        'ink-soft': '#2B3A52',
        paper: '#EFF1EA',
        'paper-raised': '#F8F9F4',
        line: '#D8D9CE',
        moss: '#3F6C4C',
        'moss-soft': '#E4EBE1',
        ochre: '#B8873B',
        'ochre-soft': '#F3E8D3',
        brick: '#B0483F',
        'brick-soft': '#F3E0DD',
        slate: '#5B6470',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(24,36,55,0.06), 0 1px 0 rgba(24,36,55,0.04)',
      },
    },
  },
  plugins: [],
};
