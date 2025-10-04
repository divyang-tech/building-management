import { IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';

import type { Props as TextFieldProps } from '../TextField';

export interface Props
  extends DistributiveOmit<TextFieldProps, 'type' | 'classes'> {
  classes?: Partial<
    TextFieldProps['classes'] &
      Record<
        | 'inputAdornment'
        | 'togglePasswordVisibilityButton'
        | 'visibilityOnIcon'
        | 'visibilityOffIcon',
        string
      >
  >;
  /** @default false */
  canSeePassword?: boolean;
}

export const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.grey[600],
}));
