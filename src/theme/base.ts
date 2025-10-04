import type { ThemeOptions } from '@mui/material';

import { baseTypographyStyles, fontFamily, fontWeight } from './variables';

const baseTheme: ThemeOptions = {
  typography: {
    fontFamily,
    fontWeightBold: fontWeight.bold,
    fontWeightRegular: fontWeight.regular,
    fontWeightLight: fontWeight.light,
    display1Bold: {
      ...baseTypographyStyles.display1,
      fontWeight: fontWeight.bold,
    },
    display1Regular: {
      ...baseTypographyStyles.display1,
      fontWeight: fontWeight.regular,
    },
    display1Light: {
      ...baseTypographyStyles.display1,
      fontWeight: fontWeight.light,
    },
    display2Bold: {
      ...baseTypographyStyles.display2,
      fontWeight: fontWeight.bold,
    },
    display2Regular: {
      ...baseTypographyStyles.display2,
      fontWeight: fontWeight.regular,
    },
    display2Light: {
      ...baseTypographyStyles.display2,
      fontWeight: fontWeight.light,
    },
    h1Bold: { ...baseTypographyStyles.h1, fontWeight: fontWeight.bold },
    h1Regular: {
      ...baseTypographyStyles.h1,
      fontWeight: fontWeight.regular,
    },
    h1Light: { ...baseTypographyStyles.h1, fontWeight: fontWeight.light },
    h2Bold: { ...baseTypographyStyles.h2, fontWeight: fontWeight.bold },
    h2Regular: {
      ...baseTypographyStyles.h2,
      fontWeight: fontWeight.regular,
    },
    h2Light: { ...baseTypographyStyles.h2, fontWeight: fontWeight.light },
    h3Bold: { ...baseTypographyStyles.h3, fontWeight: fontWeight.bold },
    h3Regular: {
      ...baseTypographyStyles.h3,
      fontWeight: fontWeight.regular,
    },
    h3Light: { ...baseTypographyStyles.h3, fontWeight: fontWeight.light },
    h4Bold: { ...baseTypographyStyles.h4, fontWeight: fontWeight.bold },
    h4Regular: {
      ...baseTypographyStyles.h4,
      fontWeight: fontWeight.regular,
    },
    h4Light: { ...baseTypographyStyles.h4, fontWeight: fontWeight.light },
    h5Bold: { ...baseTypographyStyles.h5, fontWeight: fontWeight.bold },
    h5Regular: {
      ...baseTypographyStyles.h5,
      fontWeight: fontWeight.regular,
    },
    h5Light: { ...baseTypographyStyles.h5, fontWeight: fontWeight.light },
    h6Bold: { ...baseTypographyStyles.h6, fontWeight: fontWeight.bold },
    h6Regular: {
      ...baseTypographyStyles.h6,
      fontWeight: fontWeight.regular,
    },
    h6Light: { ...baseTypographyStyles.h6, fontWeight: fontWeight.light },
    paragraphBold: {
      ...baseTypographyStyles.paragraph,
      fontWeight: fontWeight.bold,
    },
    paragraphRegular: {
      ...baseTypographyStyles.paragraph,
      fontWeight: fontWeight.regular,
    },
    paragraphLight: {
      ...baseTypographyStyles.paragraph,
      fontWeight: fontWeight.light,
    },
    textMdBold: {
      ...baseTypographyStyles.textMd,
      fontWeight: fontWeight.bold,
    },
    textMdRegular: {
      ...baseTypographyStyles.textMd,
      fontWeight: fontWeight.regular,
    },
    textMdLight: {
      ...baseTypographyStyles.textMd,
      fontWeight: fontWeight.light,
    },
    textSmBold: {
      ...baseTypographyStyles.textSm,
      fontWeight: fontWeight.bold,
    },
    textSmRegular: {
      ...baseTypographyStyles.textSm,
      fontWeight: fontWeight.regular,
    },
    textSmLight: {
      ...baseTypographyStyles.textSm,
      fontWeight: fontWeight.light,
    },
    textXsBold: { ...baseTypographyStyles.textXs, fontWeight: fontWeight.bold },
    textXsRegular: { ...baseTypographyStyles.textXs, fontWeight: fontWeight.regular },
    textXsLight: { ...baseTypographyStyles.textXs, fontWeight: fontWeight.light },
    textTinyBold: { ...baseTypographyStyles.textTiny, fontWeight: fontWeight.bold },
    textTinyRegular: { ...baseTypographyStyles.textTiny, fontWeight: fontWeight.regular },
    textTinyLight: { ...baseTypographyStyles.textTiny, fontWeight: fontWeight.light },
  },
  spacing: (factor: number | string) => (typeof factor === 'number' ? `${0.25 * factor}rem` : factor),
};

export default baseTheme;
