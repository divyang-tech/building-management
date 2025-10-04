import type {
  Palette,
  PaletteColor as _PaletteColor,
  SimplePaletteColorOptions as _SimplePaletteColorOptions,
  TypeBackground as _TypeBackground,
  TypeText as _TypeText,
} from '@mui/material/styles/createPalette';
import type { Theme as _Theme, ThemeOptions as _ThemeOptions } from '@mui/material/styles/createTheme';
import type {
  FontStyle,
  FontStyleOptions,
  TypographyStyle,
  TypographyStyleOptions,
  TypographyUtils,
  Variant as MuiTypographyVariant,
} from '@mui/material/styles/createTypography';

import { TypographyProps } from '@mui/material/Typography';

type MuiTypographyVariant = TypographyProps['variant'];

type FindleColorIntensity = 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

/**
 * FIXME: _Variant is used for backward compatibility
 * _Variant should be removed once new designs are implemented
 */
export type FindleCustomTypographyVariant =
  | 'display1Bold'
  | 'display1Light'
  | 'display1Regular'
  | 'display2Bold'
  | 'display2Light'
  | 'display2Regular'
  | 'h1Bold'
  | 'h1Light'
  | 'h1Regular'
  | 'h2Bold'
  | 'h2Light'
  | 'h2Regular'
  | 'h3Bold'
  | 'h3Light'
  | 'h3Regular'
  | 'h4Bold'
  | 'h4Light'
  | 'h4Regular'
  | 'h5Bold'
  | 'h5Light'
  | 'h5Regular'
  | 'h6Bold'
  | 'h6Light'
  | 'h6Regular'
  | 'paragraphBold'
  | 'paragraphLight'
  | 'paragraphRegular'
  | 'textMdBold'
  | 'textMdLight'
  | 'textMdRegular'
  | 'textSmBold'
  | 'textSmLight'
  | 'textSmRegular'
  | 'textXsBold'
  | 'textXsLight'
  | 'textXsRegular'
  | 'textTinyBold'
  | 'textTinyLight'
  | 'textTinyRegular';

export type FindleTypographyVariant = FindleCustomTypographyVariant;

type FindleTypographyVariants = {
  [K in FindleTypographyVariant]?: true;
};

declare module '@mui/material' {
  /* add contrastColors key to Color to have `contrastColors` key in `grey` color in Theme */
  export interface Color extends Record<FindleColorIntensity, string> {
    contrastColors: Record<FindleColorIntensity, string>;
  }
}

declare module '@mui/material/styles' {
  /* adding custom keys to Theme.palette.background */

  interface TypeBackground extends _TypeBackground {
    level1: string;
    level2: string;
    contrastColors: DistributiveOmit<TypeBackground, 'contrastColors'>;
  }

  /* adding custom keys to Theme.palette.text */

  interface TypeText extends _TypeText {
    dark: string;
    placeholder: string;
  }

  /* add custom keys to Theme.palette.[primary | secondary | error | warning | info | success] */

  export interface SimplePaletteColorOptions
    extends _SimplePaletteColorOptions,
      Partial<Record<FindleColorIntensity, string>> {
    highContrast?: string;
    lowContrast?: string;
    contrastColors?: Partial<Record<FindleColorIntensity, string>>;
  }

  export interface PaletteColor extends _PaletteColor, Record<FindleColorIntensity, string> {
    highContrast: string;
    lowContrast: string;
    contrastColors: Record<FindleColorIntensity, string>;
  }
}

declare module '@mui/material/styles/createTypography' {
  export type Variant = FindleTypographyVariant;

  export interface Typography
    extends Record<FindleTypographyVariant, TypographyStyle>,
      FontStyle,
      TypographyUtils {}

  export interface TypographyOptions
    extends Partial<Record<FindleTypographyVariant, TypographyStyleOptions> & FontStyleOptions> {}
}

declare module '@mui/material/Typography' {
  /* adding new variants to Typography component */

  export interface TypographyPropsVariantOverrides extends FindleTypographyVariants {}
}

declare module '@mui/material/styles' {
  export interface TypographyVariants extends Record<FindleTypographyVariant, TypographyStyle> {}

  export interface TypographyVariantsOptions
    extends Partial<Record<FindleTypographyVariant, TypographyStyleOptions>> {}
}

declare module '@mui/material/Button/Button' {
  export interface ButtonPropsColorOverrides {
    grey: true;
  }
}

export {};
