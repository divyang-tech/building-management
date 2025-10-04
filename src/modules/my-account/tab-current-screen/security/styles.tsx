import { Stack, styled } from '@mui/material';
import { generateClasses } from '../../../../utils/helpers';

export const Root = styled(Stack)(() => ({
  height: '100%',
  width: '100%',
  overflow: 'hidden',
}));

export const CardRoot = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(6),
  borderRadius: 16,
  border: `1px solid ${theme.palette.grey[200]}`,
  backgroundColor: theme.palette.common.white,
  gap: theme.spacing(3),
}));

export const VerificationRow = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start', // Changed from 'center' to 'flex-start'
  padding: theme.spacing(3, 0), // Increased padding for better spacing
  borderBottom: `1px solid ${theme.palette.grey[100]}`,
  gap: theme.spacing(3),
  '&:last-child': {
    borderBottom: 'none',
  },
}));

export const StatusChip = styled('div')<{ statusColor: string }>(
  ({ theme, statusColor }) => ({
    padding: theme.spacing(1, 2),
    borderRadius: 100,
    backgroundColor: `${statusColor}20`,
    border: `1px solid ${statusColor}`,
    color: statusColor,
    fontSize: '12px',
    fontWeight: 500,
    textTransform: 'capitalize',
  })
);
