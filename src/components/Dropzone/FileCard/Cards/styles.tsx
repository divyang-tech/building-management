import { Stack, styled } from '@mui/material';

export const CardRoot = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: 16,
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: theme.palette.primary[800],
}));
