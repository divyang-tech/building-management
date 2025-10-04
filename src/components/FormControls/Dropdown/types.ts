import { type SelectProps } from '@mui/material';

import { generateClasses } from '../../../utils/helpers';

export const dropdownClasses = generateClasses('Dropdown', [
  'root',
  'label',
  'select',
  'valueLabel',
  'dropdownIcon',
  'option',
  'optionLabel',
  'optionIcon',
  'selectedOption',
  'disabledOption',
  'helperTextRoot',
  'helperText',
]);

export type DropdownProps = DistributiveOmit<SelectProps, 'variant' | 'size' | 'classes'> & {
  options: { value: string; label: string }[];
  placeholder?: string;
  helperText?: string;
  classes?: Partial<typeof dropdownClasses>;
};
