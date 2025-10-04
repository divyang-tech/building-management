import { forwardRef, type Ref } from 'react';

import { FormControl } from '@mui/material';
import clsx from 'clsx';

import CheckmarkIcon from '../../../icons/CheckmarkIcon';
import ChevronDownIcon from '../../../icons/ChevronDownIcon';
import Typography from '../../Typography';
import { HelperText, Option, Select, StyledInputLabel } from './styles';
import { dropdownClasses, type DropdownProps } from './types';

export type { DropdownProps };

const DropDown = (
  { options, error, placeholder, helperText, className, classes, ...props }: DropdownProps,
  ref: Ref<HTMLDivElement>
) => {
  return (
    <FormControl
      variant="standard"
      ref={ref}
      className={clsx(className, classes?.root, dropdownClasses.root)}
    >
      {props.label && (
        <StyledInputLabel shrink required={props.required} className={clsx(classes?.label)}>
          {props.label}
        </StyledInputLabel>
      )}
      <Select
        {...props}
        variant="standard"
        size="medium"
        IconComponent={(props) => (
          <ChevronDownIcon {...props} className={clsx(classes?.dropdownIcon, dropdownClasses.dropdownIcon)} />
        )}
        displayEmpty
        renderValue={(value) => {
          const selectedOption = options.find((option) => option.value === value);
          return (
            <>
              {selectedOption?.label ? (
                <Typography
                  variant="paragraphRegular"
                  noWrap
                  color="common.white"
                  className={clsx(classes?.valueLabel, dropdownClasses.valueLabel)}
                >
                  {/* TODO: translate this text */}
                  {selectedOption?.label ?? placeholder ?? 'None'}
                </Typography>
              ) : (
                <Typography variant="paragraphRegular" noWrap color="grey.400">
                  {/* TODO: translate this text */}
                  {placeholder ?? 'None'}
                </Typography>
              )}
            </>
          );
        }}
        error={error}
        MenuProps={{
          anchorOrigin: { horizontal: 'right', vertical: 'bottom' },
          transformOrigin: { horizontal: 'right', vertical: 'top' },
        }}
        className={clsx(classes?.select, dropdownClasses.select)}
      >
        {options.map((option) => {
          return (
            <Option
              key={option.value}
              value={option.value}
              className={clsx(classes?.option, dropdownClasses.option)}
              classes={{
                selected: clsx(classes?.selectedOption, dropdownClasses.selectedOption),
                disabled: clsx(classes?.disabledOption, dropdownClasses.disabledOption),
              }}
            >
              <Typography
                variant="textSmRegular"
                className={clsx(classes?.optionLabel, dropdownClasses.optionLabel)}
              >
                {option.label}
              </Typography>
              <CheckmarkIcon className={clsx(classes?.optionIcon, dropdownClasses.optionIcon)} />
            </Option>
          );
        })}
      </Select>
      {helperText && (
        <HelperText error={error} className={clsx(classes?.helperTextRoot)}>
          <Typography
            variant="textSmRegular"
            color="inherit"
            component="span"
            className={clsx(classes?.helperText)}
          >
            {helperText}
          </Typography>
        </HelperText>
      )}
    </FormControl>
  );
};

export default forwardRef(DropDown);
