import type { ElementType } from 'react';

import { Button as MuiButton, type ButtonBaseProps, type ButtonProps as MuiButtonProps } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

import { generateClasses } from '../../utils/helpers';
import type { Props as VMProps } from './vm';

export const buttonClasses = {
  ...generateClasses('Button', [
    'root',
    'contained',
    'outlined',
    'text',
    'startIcon',
    'endIcon',
    'edgeStart',
    'edgeEnd',
    'disabled',
    'loading',
    'spinner',
  ]),
};

export type ButtonProps<C extends ElementType<any>> = VMProps &
  DistributiveOmit<MuiButtonProps, 'color' | 'onClick' | 'size'> & {
    component?: C;
    /** @default 'primary' */
    edge?: 'start' | 'end';
    iconOnly?: boolean;
    borderRadiusStyles?: 'default' | 'round';
    classes?: Partial<typeof buttonClasses>;
  };

export type Props<C extends ElementType = 'button'> = ButtonBaseProps<C, ButtonProps<C>> &
  DistributiveOmit<MuiButtonProps, 'size' | 'color'>;

export const ButtonRoot = styled(MuiButton, {
  shouldForwardProp: (prop) => !['isLoading', 'iconOnly'].includes(prop as string),
})<DistributiveOmit<Props, 'color'>>(({
  theme,
  disabled,
  isLoading,
  variant,
  borderRadiusStyles,
  iconOnly,
}) => {
  let cursor = 'pointer';

  if (disabled) cursor = 'not-allowed';
  if (isLoading) cursor = 'progress';

  let backgroundColor, foregroundColor, borderColor, opacity, disabledForegroundColor;

  switch (variant) {
    case 'outlined':
      backgroundColor = theme.palette.common.white;
      foregroundColor = alpha(theme.palette.common.black, 0.6);
      borderColor = alpha(theme.palette.common.black, 0.1);
      if (disabled && !isLoading) {
        backgroundColor = theme.palette.grey[50];
        disabledForegroundColor = theme.palette.grey.contrastColors[50];
        borderColor = theme.palette.grey.contrastColors[50];
        opacity = 0.4;
      }
      break;
    case 'text':
      backgroundColor = 'transparent';
      foregroundColor = theme.palette.common.black;
      if (disabled && !isLoading) {
        backgroundColor = 'transparent';
        disabledForegroundColor = theme.palette.grey.contrastColors[300];
        opacity = 0.4;
      }
      break;
    case 'contained':
    default:
      backgroundColor = `linear-gradient(to right, ${theme.palette.primary[800]}, ${theme.palette.primary[700]})`;
      foregroundColor = theme.palette.common.white;
      borderColor = 'transparent';
      if (disabled && !isLoading) {
        backgroundColor = `linear-gradient(to right, ${theme.palette.error[800]}, ${theme.palette.grey[600]})`;
        disabledForegroundColor = theme.palette.grey.contrastColors[400];
        opacity = 0.5;
      }
      break;
  }

  let borderRadius, padding;

  switch (borderRadiusStyles) {
    case 'round':
      borderRadius = 100;
      break;
    case 'default':
    default:
      borderRadius = 16;
      break;
  }

  if (iconOnly) {
    padding = theme.spacing(4.5);
  } else {
    padding = theme.spacing(4.5, 8);
  }

  return {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 'unset',
    fontWeight: theme.typography.fontWeightRegular,
    textTransform: 'none',
    border: '1px solid transparent',
    gap: theme.spacing(2),
    textWrap: 'nowrap',
    fontSize: theme.typography.pxToRem(16),
    lineHeight: 1,
    padding,

    cursor,

    background: backgroundColor,
    color: foregroundColor,
    borderColor,
    opacity,

    borderRadius,

    '&.Mui-disabled': {
      color: disabledForegroundColor,
    },

    [`&.${buttonClasses.edgeStart}`]: {
      marginLeft: `calc(-1 * (${theme.spacing(3)} - 1px))`,
    },
    [`&.${buttonClasses.edgeEnd}`]: {
      marginRight: `calc(-1 * (${theme.spacing(3)} - 1px))`,
    },

    [`& .${buttonClasses.startIcon}, & .${buttonClasses.endIcon}`]: {
      '& > *': {
        width: theme.typography.pxToRem(24) + ' !important',
        height: theme.typography.pxToRem(24) + ' !important',
      },
    },

    [`& .${buttonClasses.startIcon}, & .${buttonClasses.endIcon}`]: {
      margin: 0,
    },
  };
});
