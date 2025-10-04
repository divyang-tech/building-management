import { type ChangeEventHandler, forwardRef, type Ref } from 'react';

import { FormControl, Typography } from '@mui/material';
import clsx from 'clsx';

import { HelperText, inputBaseClasses, type Props, StyledInputBase, StyledInputLabel } from './styles';
import useTextFieldBaseVM from './vm';

export type { Props };
export { inputBaseClasses };

const TextFieldBase = (
  { InputBaseRef, error, helperText, fullWidth, className, classes, ...props }: Props,
  ref: Ref<HTMLDivElement>
) => {
  const { ids, value, handleChange: _handleChange } = useTextFieldBaseVM(props);

  const handleChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    _handleChange(event.target.value);
    props.onChange?.(event);
  };

  return (
    <FormControl
      variant="standard"
      fullWidth={fullWidth}
      ref={ref}
      className={clsx(className, classes?.root)}
    >
      {props.label && (
        <StyledInputLabel shrink htmlFor={ids.input} required={props.required} className={classes?.label}>
          {props.label}
        </StyledInputLabel>
      )}
      <StyledInputBase
        {...props}
        ref={InputBaseRef}
        id={ids.input}
        size="medium"
        value={value}
        onChange={handleChange}
        error={error}
        aria-describedby={ids.helperText}
        className={clsx(inputBaseClasses.root, classes?.inputBase)}
        inputProps={{
          ...props.inputProps,
          'aria-label': props['aria-label'] ?? props.placeholder,
          className: clsx(props.inputProps?.className, classes?.input, inputBaseClasses.inputSizeMedium),
        }}
      />
      {helperText && (
        <HelperText id={ids.helperText} error={error} className={classes?.helperTextRoot}>
          <Typography
            variant="textSmRegular"
            color="inherit"
            component="span"
            className={classes?.helperText}
          >
            {helperText}
          </Typography>
        </HelperText>
      )}
    </FormControl>
  );
};

export default forwardRef(TextFieldBase);
