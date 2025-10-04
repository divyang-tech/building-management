// src/modules/manage-listings/components/PropertyStatusCards/styles.tsx
import { Stack, styled, Box } from '@mui/material';

export const CardsContainer = styled(Stack)(({ theme }) => ({
  flexDirection: 'row',
  gap: theme.spacing(4),
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
  },
}));

export const StatusCard = styled(Box)(({ theme }) => ({
  padding: theme.spacing(4),
  backgroundColor: theme.palette.common.white,
  borderRadius: theme.spacing(3),
  border: `1px solid #0000001A`,
  flex: 1,
}));

export const ProgressRing = styled('div')({
  position: 'relative',
  width: 60,
  height: 60,
});

export const ProgressValue = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  fontSize: '12px',
  fontWeight: 600,
  color: theme.palette.common.black,
}));
