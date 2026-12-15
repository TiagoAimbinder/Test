/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      /** Breakpoints del sitio: mobile hasta 820px, desktop desde 821px, ancho desde 1101px */
      screens: {
        tablet: '540px',
        desk: '821px',
        wide: '1101px',
      },

      colors: {
        /** Fondo: el lote de noche */
        stage: '#0a0b0a',
        graphite: '#141614',
        rule: {
          DEFAULT: '#262826',
          strong: '#3a3d3a',
        },
        /** Verde S1 */
        s1: {
          DEFAULT: '#62bb46',
          hover: '#7ccb63',
        },
        bone: '#edede6',
        stone: {
          DEFAULT: '#8a8f86',
          soft: '#a9aca3',
        },
        danger: {
          DEFAULT: '#e2826f',
          soft: '#ff8a8d',
          line: '#e5484d',
        },
        /** Rojo del logo de BPB Group */
        bpb: '#ce1324',
      },

      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },

      maxWidth: {
        wrap: '1360px',
      },

      spacing: {
        header: 'var(--header-h)',
        gutter: 'var(--gutter)',
      },

      transitionTimingFunction: {
        out: 'cubic-bezier(.16, 1, .3, 1)',
      },

      dropShadow: {
        product: '0 28px 36px rgba(0, 0, 0, .55)',
        hero: '0 40px 60px rgba(0, 0, 0, .65)',
      },
    },
  },
  plugins: [],
}
