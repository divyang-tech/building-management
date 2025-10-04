// src/modules/manage-listings/components/Pagination/styles.tsx
import { Stack, styled, Button } from '@mui/material';

export const PaginationContainer = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(3, 0),
}));

export const PageButton = styled(Button)(({ theme }) => ({
  minWidth: 32,
  width: 32,
  height: 32,
  padding: 0,
  fontSize: '14px',
  color: theme.palette.text.secondary,
  backgroundColor: 'transparent',
  border: 'none',
  borderRadius: theme.spacing(1),
  '&:hover': {
    backgroundColor: theme.palette.grey[100],
  },
}));

export const CurrentPageButton = styled(PageButton)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  color: theme.palette.common.white,
  '&:hover': {
    backgroundColor: theme.palette.primary.dark,
  },
}));
