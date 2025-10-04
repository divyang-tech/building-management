import { Stack, styled } from '@mui/material';

export const Root = styled(Stack)(({ theme }) => ({
  width: '100%',
  height: '100%',
}));

export const SideImageContainer = styled(Stack)(({ theme }) => ({
  width: 480,
  height: '100%',
  overflow: 'hidden',
}));

export const Image = styled('img')(({ theme }) => ({
  height: '100%',
  width: '100%',
}));
