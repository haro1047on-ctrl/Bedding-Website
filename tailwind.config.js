/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Authoritative Loomhouse Palette (Loom house branding.pdf)
        'loom-beige': '#EBDEC7',
        'loom-taupe': '#C8BAAF',
        'loom-brown': '#2C1F16',

        // Semantic Storefront Tokens aligned to Loomhouse
        porcelain: '#EBDEC7',
        chalk: '#FFFFFF',
        oat: '#EBDEC7',
        'oat-light': '#EBDEC7',
        'oat-stone': '#C8BAAF',
        'sand-subtle': '#C8BAAF',
        'sand-border': '#C8BAAF',
        umber: '#2C1F16',
        'umber-dark': '#2C1F16',
        'olive-ink': '#2C1F16',
        'olive-light': '#2C1F16',
        terracotta: '#2C1F16',
        'terracotta-muted': '#C8BAAF',
        'clay-rose': '#C8BAAF',
        'dusk-blue': '#C8BAAF',
        charcoal: '#2C1F16',
        'soft-graphite': '#2C1F16',
        'ss-banner': '#2C1F16',
        'ss-banner-text': '#EBDEC7',
      },
      fontFamily: {
        sans: ['"Helvetica Neue"', 'GrotesqueRegular', 'Helvetica', 'Arial', 'sans-serif'],
        grotesque: ['"Helvetica Neue"', 'GrotesqueRegular', 'Helvetica', 'Arial', 'sans-serif'],
        medium: ['"Helvetica Neue"', 'GrotesqueMedium', 'Helvetica', 'Arial', 'sans-serif'],
        bold: ['"Helvetica Neue"', 'GrotesqueBold', 'Helvetica', 'Arial', 'sans-serif'],
        serif: ['Acros', 'BradfordLLRegular', 'AwesomeSerifVAR', 'Georgia', 'serif'],
        awesome: ['Acros', 'AwesomeSerifVAR', 'BradfordLLRegular', 'Georgia', 'serif'],
        bradford: ['Acros', 'BradfordLLRegular', 'Georgia', 'serif'],
      },
      borderRadius: {
        xs: '2px',
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionTimingFunction: {
        'loom-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'loom-in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
        'loom-drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      letterSpacing: {
        tightest: '-0.03em',
        'widest-atelier': '0.22em',
        'widest-folio': '0.28em',
      },
      boxShadow: {
        '2xs': '0 1px 2px 0 rgba(44, 31, 22, 0.05)',
        subtle: '0 4px 20px -2px rgba(44, 31, 22, 0.06)',
        elevated: '0 12px 32px -4px rgba(44, 31, 22, 0.12)',
        drawer: '-8px 0 32px rgba(44, 31, 22, 0.18)',
      }
    },
  },
  plugins: [],
}
