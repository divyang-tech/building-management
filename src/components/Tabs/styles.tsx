import { alpha, styled, Tabs } from '@mui/material';

export const StyledTabs = styled(Tabs)(({ theme }) => ({
  borderRadius: 999,
  minHeight: 'unset',
  padding: 8,
  backgroundColor: '#EEEFFF',
  '& .MuiTabs-flexContainer': {
    position: 'relative',
    zIndex: 1,
  },
  '& .MuiTabs-indicator': {
    height: '100%',
    borderRadius: 999,
    background: `linear-gradient(to right, ${theme.palette.primary[800]}, ${theme.palette.primary[700]})`,
    zIndex: 0,
    transition: 'all 0.3s ease',
  },
}));
