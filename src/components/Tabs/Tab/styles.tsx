import { styled, Tab } from '@mui/material';

export const StyledTab = styled(Tab)(({ theme }) => ({
  zIndex: 2,
  minHeight: 'unset',
  padding: theme.spacing(3, 4),
  textTransform: 'none',
  borderRadius: 999,
  fontWeight: 500,
  color: theme.palette.common.black,
  // backgroundColor: '#fff',
  '&.Mui-selected': {
    color: theme.palette.common.white,
    transitionDelay: '0.15s',
    // backgroundColor: 'red',
  },
}));
