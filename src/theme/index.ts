import { useMemo } from 'react';

import type { Theme } from '@mui/material';
import { createTheme } from '@mui/material';

// import { selectThemeMode } from '../app/store/selectors';
import lightTheme from './light';
import themeOverrides from './overrides';

export const useTheme = () => {
  // const themeMode = useSelector(selectThemeMode);

  const theme = useMemo<Theme>(() => {
    // const isDarkMode = themeMode === 'dark';
    const isDarkMode = false;
    // FIXME: temporarily using lightTheme for both dark and light mode
    const tempTheme = isDarkMode ? lightTheme : lightTheme;
    const overrides = themeOverrides(tempTheme);

    // @ts-ignore
    return createTheme(tempTheme, overrides);
  }, []);

  return theme;
};
