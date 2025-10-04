import { alpha, Stack, styled, type StackProps } from '@mui/material';

import { generateClasses } from '../../../../utils/helpers';

export const professionalClasses = generateClasses('Professional', ['card']);

export const Root = styled(Stack)(() => ({
  height: '100%',
  width: '100%',
  overflow: 'hidden',

  [`& .${professionalClasses.card}`]: {
    flex: 1,
  },
}));

export const Chip = styled(Stack)(({ theme }) => ({
  borderRadius: 100,
  padding: theme.spacing(1.5, 3),
  backgroundColor: '#F6F6F6',
}));

export const Badge = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: 100,
  backgroundColor: alpha('#FCD53F', 0.24),
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: '#FCD53F',
}));

export const PerformanceCard = styled((props: StackProps) => (
  <Stack direction="row" gap={3} p={4} {...props} />
))(({ theme }) => ({
  flex: 1,
  borderRadius: 16,
  border: `1px solid ${alpha(theme.palette.primary[800], 0.2)}`,
}));

export const IconWrapper = styled(Stack)(({ theme }) => ({
  width: 50,
  height: 50,
  borderRadius: 16,
  color: theme.palette.common.white,
  backgroundColor: theme.palette.primary[800],
  padding: theme.spacing(3),
  justifyContent: 'center',
  alignItems: 'center',
}));
