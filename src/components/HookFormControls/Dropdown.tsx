import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from 'react-hook-form';

import { type SelectChangeEvent } from '@mui/material';

import PruzentDropdown, {
  type DropdownProps as PruzentDropdownProps,
} from '../FormControls/Dropdown';

type UseDropdownVMProps<T extends FieldValues> = UseControllerProps<T>;

const useDropdownVm = <T extends FieldValues>({
  control,
  name,
  defaultValue,
}: UseDropdownVMProps<T>) => {
  const controller = useController({ control, name, defaultValue });
  return { controller };
};

export type DropdownProps<T extends FieldValues> = UseDropdownVMProps<T> &
  DistributiveOmit<
    PruzentDropdownProps,
    'ref' | 'inputRef' | 'name' | 'value' | 'onChange'
  >;

const Dropdown = <T extends FieldValues>({
  control,
  name,
  defaultValue,
  helperText,
  ...props
}: DropdownProps<T>) => {
  const { controller } = useDropdownVm({ control, name, defaultValue });
  const { field, fieldState } = controller;
  const { ref: inputRef, value, onChange, onBlur } = field;
  const { error } = fieldState;

  const handleChange = (event: SelectChangeEvent<unknown>) => {
    onChange(event.target.value);
  };
  return (
    <PruzentDropdown
      {...props}
      inputRef={inputRef}
      name={name}
      value={value}
      onChange={handleChange}
      onBlur={onBlur}
      error={Boolean(error)}
      aria-invalid={Boolean(error)}
      helperText={error?.message ?? helperText}
    />
  );
};

export default Dropdown;
