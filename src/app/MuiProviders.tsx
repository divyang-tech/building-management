import type { ReactNode } from 'react';

import {
  CssBaseline,
  GlobalStyles,
  type GlobalStylesProps,
  StyledEngineProvider,
  ThemeProvider,
} from '@mui/material';

import { useTheme } from '../theme';

const globalStyles: GlobalStylesProps['styles'] = (theme) => ({
  html: {
    height: '100%',
  },
  body: {
    height: '100%',
    backgroundColor: theme.palette.common.white,
    color: theme.palette.common.black,
    boxSizing: 'border-box',
    '-webkit-font-smoothing': 'antialiased',
    '-moz-osx-font-smoothing': 'grayscale',
  },
  '#root': {
    height: '100%',
  },
});

export interface MuiProvidersProps {
  children: ReactNode;
}

const MuiProviders = ({ children }: MuiProvidersProps) => {
  const theme = useTheme();

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles styles={globalStyles} />
        {children}
      </ThemeProvider>
    </StyledEngineProvider>
  );
};

export default MuiProviders;
