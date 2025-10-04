import { type FocusEventHandler } from "react";
import {
  type FieldValues,
  useController,
  type UseControllerProps,
} from "react-hook-form";

import PruzentTextField, {
  type Props as PruzentTextFieldProps,
} from "../FormControls/TextField";

type VMProps<T extends FieldValues> = UseControllerProps<T>;

const useTextFieldVM = <T extends FieldValues>({
  control,
  name,
  defaultValue,
  rules,
}: VMProps<T>) => {
  const controller = useController({ control, name, defaultValue, rules });
  return { controller };
};

type Props<T extends FieldValues> = VMProps<T> &
  DistributiveOmit<
    PruzentTextFieldProps,
    "ref" | "inputRef" | "name" | "value" | "onChange"
  >;

const TextField = <T extends FieldValues>({
  control,
  name,
  defaultValue,
  helperText,
  onBlur,
  ...props
}: Props<T>) => {
  const { controller } = useTextFieldVM({
    control,
    name,
    defaultValue,
    rules: props.rules,
  });
  const { field, fieldState } = controller;
  const { ref: inputRef, value, onChange, onBlur: _onBlur } = field;
  const { error } = fieldState;

  const handleBlur: FocusEventHandler<HTMLInputElement> = (event) => {
    onBlur?.(event);
    _onBlur();
  };

  return (
    <PruzentTextField
      {...props}
      inputRef={inputRef}
      value={value}
      onChange={onChange}
      onBlur={handleBlur}
      error={Boolean(error)}
      aria-invalid={Boolean(error)}
      helperText={error?.message ?? helperText}
    />
  );
};

export default TextField;
