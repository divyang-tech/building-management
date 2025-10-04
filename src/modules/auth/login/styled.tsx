import { alpha, styled } from '@mui/material';

import Typography from '../../../components/Typography';

export const StyledTypo = styled(Typography)(({ theme }) => ({
  color: alpha(theme.palette.common.black, 0.6),
}));
