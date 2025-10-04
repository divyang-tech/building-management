import {
  FormHelperText,
  inputBaseClasses,
  inputClasses,
  InputLabel,
  inputLabelClasses,
  MenuItem,
  Select as MuiSelect,
  selectClasses,
  type SelectProps,
  styled,
} from '@mui/material';

import { parsePadding } from '../../../utils/dom';
import { dropdownClasses } from './types';

export const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  ...theme.typography.textSmRegular,
  lineHeight: '16px',
  transform: 'translate(0, -1.5px) scale(1)',
  color: theme.palette.common.black,

  [`&.${inputLabelClasses.focused}`]: {
    color: theme.palette.common.black,
  },
  [`& .${inputLabelClasses.asterisk}`]: {
    color: theme.palette.error[600],
  },
}));

export const Select = styled(MuiSelect)<DistributiveOmit<SelectProps, 'size'>>(({ theme }) => {
  let fontSize, iconSize, padding;
  const [paddingTop, paddingRight, paddingBottom, paddingLeft] = parsePadding(theme.spacing(4));

  fontSize = 16;
  iconSize = 32;
  padding = [paddingTop, `calc(${paddingRight} + ${32}px)`, paddingBottom, paddingLeft].join(' ');

  return {
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(2),
    borderRadius: theme.spacing(1),
    overflow: 'hidden',
    '&:before, &:after': {
      border: 'none',
    },
    '&:hover:not(.Mui-disabled)': {
      '&:before, &:after': {
        border: 'none',
      },
    },
    'label + &': {
      marginTop: theme.spacing(5),
    },
    [`& .${selectClasses.select}.${inputBaseClasses.input}.${inputClasses.input}`]: {
      fontSize: fontSize,
      fontWeight: theme.typography.fontWeightRegular,
      padding,
      display: 'flex',
      alignItems: 'center',
      borderRadius: 8,
      backgroundColor: theme.palette.common.white,
      borderWidth: 1,
      borderStyle: 'solid',
      borderColor: theme.palette.grey[300],
      '&:hover': {
        backgroundColor: theme.palette.common.white,
      },
      '&:focus, &[aria-expanded="true"]': {
        backgroundColor: theme.palette.common.white,
      },
    },
    [`& .${dropdownClasses.dropdownIcon}`]: {
      width: iconSize,
      height: 'unset',
      aspectRatio: '1',
      pointerEvents: 'none',
      position: 'absolute',
      right: 0,
      top: `calc(50% - ${iconSize / 2}px)`,
    },
    '& .MuiMenuList-root': {},
  };
});

export const Option = styled(MenuItem)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(1, 2),

  [`& .${dropdownClasses.optionIcon}`]: {
    visibility: 'hidden',
  },

  [`&.${dropdownClasses.selectedOption}`]: {
    backgroundColor: 'transparent',

    [`& .${dropdownClasses.optionIcon}`]: {
      visibility: 'visible',
    },

    '&:hover, &:focus': {
      backgroundColor: 'transparent',
    },
  },

  '&:hover, &:focus': {
    backgroundColor: theme.palette.grey[50],
  },
}));

export const HelperText = styled(FormHelperText)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: theme.palette.grey[600],
  marginLeft: 0,
  marginRight: 0,
  marginTop: 8,
}));
