// src/modules/manage-listings/components/PropertyFilters/styles.tsx
import { Stack, styled, Box, Collapse } from '@mui/material';

export const FilterContainer = styled(Stack)(({ theme }) => ({
  gap: theme.spacing(3),
  border: '1px solid #0000001A',
  borderRadius: '20px',
}));

export const TabsContainer = styled(Box)(({ theme }) => ({
  backgroundColor: '#F8F8F8',
  // borderRadius: theme.spacing(1),
  // padding: theme.spacing(1),
  borderTopLeftRadius: '20px',
  borderTopRightRadius: '20px',
  padding: '16px',

  // border: `1px solid ${theme.palette.grey[200]}`,
  // width: 'fit-content',
}));

export const SearchContainer = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.spacing(2),
  justifyContent: 'space-between',
  paddingLeft: '16px',
  paddingRight: '16px',
}));

export const FilterCollapse = styled(Collapse)(({ theme }) => ({
  // backgroundColor: theme.palette.common.white,
  // borderRadius: theme.spacing(1),
  // border: `1px solid ${theme.palette.grey[200]}`,
  paddingBottom: '16px',
  paddingLeft: '10px',
  paddingRight: '10px',
}));

// export const FilterRow = styled(Stack)(({ theme }) => ({
//   flexDirection: 'row',
//   alignItems: 'center',
//   gap: theme.spacing(2),
//   padding: theme.spacing(3),
//   flexWrap: 'wrap',
// }));

export const FilterRow = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8, // 8px gap
  padding: 10, // 10px padding
  opacity: 1,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr 1fr 1fr auto', // 4 equal columns + auto for button
  gridGap: 8,
  [theme.breakpoints.down('lg')]: {
    gridTemplateColumns: '1fr 1fr auto', // 2 columns on smaller screens
  },
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: '1fr auto', // 1 column on mobile
  },
  [theme.breakpoints.down('sm')]: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    '& .MuiFormControl-root': {
      width: '100%',
    },
  },
}));
