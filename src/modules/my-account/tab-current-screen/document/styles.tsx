import { alpha, Stack, styled } from '@mui/material';

import { generateClasses } from '../../../../utils/helpers';

export const businessClasses = generateClasses('Document', ['card']);

export const Root = styled(Stack)(() => ({
  height: '100%',
  width: '100%',
  overflow: 'hidden',

  [`& .${businessClasses.card}`]: {
    flex: 1,
  },
}));

export const BannerWrapper = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(6),
  gap: theme.spacing(0),
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.grey[800], 0.5)}`,
  backgroundColor: theme.palette.primary[50],
}));
