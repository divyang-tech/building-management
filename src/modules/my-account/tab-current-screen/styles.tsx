import { alpha, Stack, type StackProps, styled } from '@mui/material';

import Button from '../../../components/Button';
import Typography from '../../../components/Typography';

export const CardRoot = styled((props: StackProps) => (
  <Stack gap={1} {...props} pb={2} />
))(({ theme }) => ({
  borderBottom: `1px solid ${theme.palette.grey[200]}`,
}));

export const Title = styled(Typography)(({ theme }) => ({
  color: alpha(theme.palette.common.black, 0.6),
}));

export const NavigationButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(4.5, 8),
}));

export const Value = styled(Typography)(({ theme }) => ({
  color: theme.palette.common.black,
  fontSize: '14px',
  lineHeight: '20px',
  minHeight: '20px',
}));

// Update NavigationButton if needed
// export const NavigationButton = styled('button')(({ theme }) => ({
//   padding: theme.spacing(2, 4),
//   borderRadius: 8,
//   border: `1px solid ${theme.palette.grey[300]}`,
//   backgroundColor: theme.palette.common.white,
//   color: theme.palette.common.black,
//   cursor: 'pointer',
//   fontSize: '14px',
//   fontWeight: 500,
//   transition: 'all 0.2s ease',
//   '&:hover': {
//     backgroundColor: theme.palette.grey[50],
//   },
//   '&:disabled': {
//     opacity: 0.6,
//     cursor: 'not-allowed',
//   },
// }));
