import { Stack, styled } from '@mui/material';

import { generateClasses } from '../../../../utils/helpers';

export const businessClasses = generateClasses('Business', ['card']);

export const Root = styled(Stack)(() => ({
  height: '100%',
  width: '100%',
  overflow: 'hidden',

  [`& .${businessClasses.card}`]: {
    flex: 1,
  },
}));
