import { createTheme } from '@mui/material';

import baseTheme from './base';
import { createThemeColor } from './helpers';
import { type ColorName, colorPalette, type ColorVariant } from './variables';

const {
  blue,
  green,
  grey,
  orange,
  red,
}: Record<ColorName, Record<ColorVariant, string>> = Object.freeze({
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
});

const theme = createTheme(baseTheme, {
  palette: {
    mode: 'light',
    primary: createThemeColor({ colorSet: blue }),
    error: createThemeColor({ colorSet: red, contrastThreshold: 300 }),
    warning: createThemeColor({ colorSet: orange, contrastThreshold: 700 }),
    success: createThemeColor({ colorSet: green, contrastThreshold: 500 }),
    grey: createThemeColor({ colorSet: grey, contrastThreshold: 500 }),
    background: {
      default: '#e5e5e5',
      paper: colorPalette.white,
      level1: grey[50],
      level2: grey[100],
      contrastColors: {
        default: grey[700],
        paper: colorPalette.black,
        level1: grey[300],
        level2: grey[400],
      },
    },
    text: {
      dark: grey[800],
      primary: grey[600],
      secondary: grey[400],
      placeholder: grey[400],
      disabled: grey[400],
    },
    divider: grey[200],
    action: {
      hover: grey[100],
      disabledOpacity: 1,
      disabledBackground: grey[200],
    },
  },
});

export default theme;
