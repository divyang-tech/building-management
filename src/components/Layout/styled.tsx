import { Stack, type StackProps, styled } from '@mui/material';

import { generateClasses } from '../../utils/helpers';

export const layoutClasses = generateClasses('Layout', ['mainContent']);

export const Root = styled((props: StackProps) => <Stack {...props} direction="row" />)(({}) => ({
  height: '100%',

  [`& .${layoutClasses.mainContent}`]: {
    flex: 1,
  },
}));

export const MainContent = styled(Stack)(() => ({}));
