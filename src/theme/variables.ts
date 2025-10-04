export type ColorName = 'blue' | 'green' | 'orange' | 'red' | 'grey';
export type ColorVariant = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

export type ConstantColors = 'white' | 'black';

export const colorPalette: Record<ColorName, Record<ColorVariant, string>> & Record<ConstantColors, string> =
  Object.freeze({
    blue: {
      50: '#EEF0FD', // Light Blue – your original lightest shade
      100: '#D4F6FB', // Generated (light tint of Cyan)
      200: '#A6EFFE', // Generated (mid tint of Cyan)
      300: '#75DFFC', // Generated (Cyan-like mid)
      400: '#43E5F7', // Cyan – your provided bright aqua blue
      500: '#466BA4', // Denim Blue – your provided mid/dark blue
      600: '#4F46E5', // Secondly Blue – strong, vivid blue
      700: '#2A38CD', // Your main deep blue
      800: '#151C67', // Dusk Blue – deep navy
      900: '#0E1743', // Generated – very dark navy for contrast
    },
    green: {
      50: '#ECFDF3', // lightest background
      100: '#D1FADF',
      200: '#A6F4C5',
      300: '#6CE9A6',
      400: '#32D583',
      500: '#1AB942', // main
      600: '#159734',
      700: '#107429',
      800: '#0B571F',
      900: '#083F17', // darkest
    },
    orange: {
      50: '#FFF8EB', // lightest
      100: '#FFEFC7',
      200: '#FFE39E',
      300: '#FFD470',
      400: '#FFC247',
      500: '#FF9500', // main
      600: '#E68500',
      700: '#BF6F00',
      800: '#995A00',
      900: '#7A4900', // darkest
    },
    red: {
      50: '#FFF5F4', // very light (backgrounds)
      100: '#FFE5E3', // light
      200: '#FFBBB5', // soft tint
      300: '#FF9186', // lighter than main
      400: '#FF6B5D', // slightly lighter
      500: '#FF5349', // main
      600: '#E64A40', // slightly darker
      700: '#C23E35', // dark
      800: '#9E312A', // darker
      900: '#7F261F', // darkest
    },
    grey: {
      50: '#f8fafc',
      100: '#f1f5f9',
      200: '#e2e8f0',
      300: '#cbd5e1',
      400: '#94a3b8',
      500: '#64748b',
      600: '#475569',
      700: '#334155',
      800: '#1e293b',
      900: '#0f172a',
    },
    white: '#ffffff',
    black: '#000000',
  });

export const fontFamily = 'Telegraf';

export const fontWeight = Object.freeze({
  light: 200,
  regular: 400,
  bold: 800,
});

export const baseTypographyStyles: Record<string, React.CSSProperties> = {
  display1: {
    fontFamily,
    fontSize: '4.5rem',
    lineHeight: 1.1, // slight breathing room for large headings
  },
  display2: {
    fontFamily,
    fontSize: '3.75rem',
    lineHeight: 1.1,
  },
  h1: {
    fontFamily,
    fontSize: '3rem',
    lineHeight: 1.15,
  },
  h2: {
    fontFamily,
    fontSize: '2.25rem',
    lineHeight: 1.2,
  },
  h3: {
    fontFamily,
    fontSize: '1.875rem',
    lineHeight: 1.25,
  },
  h4: {
    fontFamily,
    fontSize: '1.5rem',
    lineHeight: 1.3,
  },
  h5: {
    fontFamily,
    fontSize: '1.25rem',
    lineHeight: 1.35,
  },
  h6: {
    fontFamily,
    fontSize: '1.125rem',
    lineHeight: 1.4,
  },
  paragraph: {
    fontFamily,
    fontSize: '1rem',
    lineHeight: 1.5,
  },
  textMd: {
    fontFamily,
    fontSize: '0.875rem',
    lineHeight: 1.4,
  },
  textSm: {
    fontFamily,
    fontSize: '0.75rem',
    lineHeight: 1.4,
  },
  textXs: {
    fontFamily,
    fontSize: '0.625rem',
    lineHeight: 1.3,
  },
  textTiny: {
    fontFamily,
    fontSize: '0.5rem',
    lineHeight: 1.2,
  },
};
