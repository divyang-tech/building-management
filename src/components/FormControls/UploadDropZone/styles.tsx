import { alpha, FormHelperText, InputLabel, inputLabelClasses, Stack, styled } from '@mui/material';

import Typography from '../../Typography';

export const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  ...theme.typography.textSmRegular,
  lineHeight: '16px',
  transform: 'translate(0, -1.5px) scale(1)',
  color: theme.palette.common.black,

  [`& .${inputLabelClasses.asterisk}`]: {
    color: theme.palette.error[600],
  },
}));

export const HelperText = styled(FormHelperText)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: theme.palette.grey[600],
  marginTop: 8,
}));

export const DropZoneContainer = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(7),
  borderRadius: 16,
  borderWidth: 1,
  borderStyle: 'dashed',
  borderColor: theme.palette.grey[400],
  backgroundColor: theme.palette.common.white,
}));

export const StyledTypo = styled(Typography)(({ theme }) => ({
  color: alpha(theme.palette.common.black, 0.6),
}));
