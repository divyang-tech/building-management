// src/modules/manage-listings/components/PropertyTable/styles.tsx
import {
  Avatar,
  Chip,
  Stack,
  styled,
  Switch,
  type SwitchProps,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';

export const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  borderRadius: 0,
  border: 'none',
  boxShadow: 'none',
  overflow: 'visible',
}));

export const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: '#F8F8F8',
  '& .MuiTableCell-root': {
    fontWeight: 600,
    fontSize: '14px',
    color: theme.palette.text.primary,
    borderBottom: `1px solid ${theme.palette.grey[200]}`,
    padding: theme.spacing(3, 2),
    '&:first-of-type': {
      paddingLeft: theme.spacing(3),
    },
    '&:last-of-type': {
      paddingRight: theme.spacing(3),
    },
  },
}));

export const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:hover': {
    backgroundColor: theme.palette.grey[50],
  },
  '& .MuiTableCell-root': {
    borderBottom: `1px solid ${theme.palette.grey[100]}`,
    padding: theme.spacing(3, 2),
    '&:first-of-type': {
      paddingLeft: theme.spacing(3),
    },
    '&:last-of-type': {
      paddingRight: theme.spacing(3),
    },
  },
}));

export const StatusChip = styled(Chip)<{ statusColor: string }>(
  ({ theme, statusColor }) => ({
    backgroundColor: `${statusColor}20`,
    color: statusColor,
    border: `1px solid ${statusColor}`,
    fontSize: '12px',
    fontWeight: 500,
    '& .MuiChip-label': {
      padding: theme.spacing(1, 2),
    },
  })
);

export const PropertyImage = styled(Avatar)(({ theme }) => ({
  width: 40,
  height: 40,
  borderRadius: theme.spacing(1),
}));

export const PropertyInfo = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

// iOS Switch - Exact copy from your provided code
export const IOSSwitch = styled((props: SwitchProps) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: '#151C67E5',
        opacity: 1,
        border: 0,
        ...theme.applyStyles('dark', {
          backgroundColor: '#151C67E5',
        }),
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#151C67E5',
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color: theme.palette.grey[100],
      ...theme.applyStyles('dark', {
        color: theme.palette.grey[600],
      }),
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: 0.7,
      ...theme.applyStyles('dark', {
        opacity: 0.3,
      }),
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: '#E9E9EA',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
    ...theme.applyStyles('dark', {
      backgroundColor: '#39393D',
    }),
  },
}));
