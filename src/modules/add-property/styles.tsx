import { styled } from '@mui/material';
import { Stack } from '@mui/system';
import Button from '../../components/Button';

export const Root = styled(Stack)(({ theme }) => ({
  width: '100%',
  height: '100%',
  padding: theme.spacing(10, 39),

  '& .MuiStepIcon-root.Mui-active': {
    color: theme.palette.primary[800],
  },

  '& .MuiStepIcon-root.Mui-completed': {
    color: theme.palette.primary[800],
  },
}));

export const NavigatButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(4.5, 8),
}));
