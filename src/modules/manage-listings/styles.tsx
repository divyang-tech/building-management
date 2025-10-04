// src/modules/manage-listings/styles.tsx
import { Stack, styled } from '@mui/material';

export const Root = styled(Stack)(({ theme }) => ({
  height: '100%',
  width: '100%',
  //   backgroundColor: theme.palette.background.default,
}));

export const ContentWrapper = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(6),
  height: '100%',
  overflow: 'auto',
}));
