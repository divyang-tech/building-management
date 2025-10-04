import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from 'react-hook-form';

import PruzentPasswordTextField, {
  type Props as PruzentPasswordTextFieldProps,
} from '../FormControls/PasswordTextField';

type VMProps<T extends FieldValues> = UseControllerProps<T>;

const usePasswordTextFieldVM = <T extends FieldValues>({
  control,
  name,
  defaultValue,
  rules
}: VMProps<T>) => {
  const controller = useController({ control, name, defaultValue, rules });
  return { controller };
};

type Props<T extends FieldValues> = VMProps<T> &
  DistributiveOmit<
    PruzentPasswordTextFieldProps,
    'ref' | 'inputRef' | 'name' | 'value' | 'onChange' | 'onBlur'
  >;

const PasswordTextField = <T extends FieldValues>({
  control,
  name,
  defaultValue,
  helperText,
  ...props
}: Props<T>) => {
  const { controller } = usePasswordTextFieldVM({
    control,
    name,
    defaultValue,
    rules: props.rules
  });
  const { field, fieldState } = controller;
  const { ref: inputRef, value, onChange, onBlur } = field;
  const { error } = fieldState;

  return (
    <PruzentPasswordTextField
      {...props}
      inputRef={inputRef}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      error={Boolean(error)}
      aria-invalid={Boolean(error)}
      helperText={error?.message ?? helperText}
    />
  );
};

export default PasswordTextField;
