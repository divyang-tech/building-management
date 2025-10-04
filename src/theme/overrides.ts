import { type Theme, type ThemeOptions } from '@mui/material';

const overrides = (theme: Theme): ThemeOptions => ({
  components: {
    MuiButton: {
      defaultProps: {
        disableFocusRipple: true,
        disableRipple: true,
      },
    },
    MuiTypography: {
      defaultProps: {
        variant: 'paragraphRegular',
        variantMapping: {
          display1Bold: 'div',
          display1Regular: 'div',
          display1Light: 'div',

          display2Bold: 'div',
          display2Regular: 'div',
          display2Light: 'div',

          h1Bold: 'h1',
          h1Regular: 'h1',
          h1Light: 'h1',

          h2Bold: 'h2',
          h2Regular: 'h2',
          h2Light: 'h2',

          h3Bold: 'h3',
          h3Regular: 'h3',
          h3Light: 'h3',

          h4Bold: 'h4',
          h4Regular: 'h4',
          h4Light: 'h4',

          h5Bold: 'h5',
          h5Regular: 'h5',
          h5Light: 'h5',

          h6Bold: 'h6',
          h6Regular: 'h6',
          h6Light: 'h6',

          paragraphBold: 'p',
          paragraphRegular: 'p',
          paragraphLight: 'p',

          textMdBold: 'p',
          textMdRegular: 'p',
          textMdLight: 'p',

          textSmBold: 'p',
          textSmRegular: 'p',
          textSmLight: 'p',

          textXsBold: 'p',
          textXsRegular: 'p',
          textXsLight: 'p',
        },
      },
    },
  },
});

export default overrides;
