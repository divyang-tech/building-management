import { alpha, Stack, styled } from '@mui/material';

import Typography from '../../../../components/Typography';
import { generateClasses } from '../../../../utils/helpers';

export const profileClasses = generateClasses('Business', ['card']);

export const Root = styled(Stack)(() => ({
  height: '100%',
  width: '100%',
  overflow: 'hidden',

  [`& .${profileClasses.card}`]: {
    flex: 1,
  },
}));

export const Chip = styled(Stack)(({ theme }) => ({
  borderRadius: 100,
  padding: theme.spacing(1.5, 3),
  backgroundColor: '#F6F6F6',
}));

export const ImageWrapper = styled(Stack)(({}) => ({
  width: '100%',
  height: '200px',
  borderRadius: 16,
  overflow: 'hidden',
}));

export const Image = styled('img')(() => ({
  height: '100%',
  width: '100%',
}));

export const ProfileRoot = styled(Stack)(() => ({
  position: 'absolute',
  bottom: 0,
  transform: 'translateY(50%)',
  left: 34,
}));

export const ProfileImageWrapper = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1),
  width: 132,
  height: 132,
  borderRadius: 100,
  backgroundColor: theme.palette.common.white,
  overflow: 'hidden',
}));

export const StyledTypo = styled(Typography)(({ theme }) => ({
  color: alpha(theme.palette.common.black, 0.6),
}));

export const Badge = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(1, 2),
  borderRadius: 100,
  backgroundColor: alpha('#FCD53F', 0.24),
  borderWidth: 1,
  borderStyle: 'solid',
  borderColor: '#FCD53F',
}));
