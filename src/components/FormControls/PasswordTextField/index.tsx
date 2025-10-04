import { forwardRef, type MouseEventHandler, type Ref } from 'react';

import { InputAdornment } from '@mui/material';

import EyeIcon from '../../../icons/EyeIcon';
import EyeOffIcon from '../../../icons/EyeOffIcon';
import TextField from '../TextField';
import { type Props, StyledIconButton } from './styles';
import usePasswordTextFieldVM from './vm';

export type { Props };

const PasswordTextField = (
  { classes, canSeePassword = false, ...props }: Props,
  ref: Ref<HTMLDivElement>
) => {
  const { isPasswordVisible, handleTogglePasswordVisibilityClick } =
    usePasswordTextFieldVM();

  const handleTogglePasswordVisibilityMouseDown: MouseEventHandler<
    HTMLButtonElement
  > = (event) => {
    event.preventDefault();
  };

  return (
    <TextField
      {...props}
      ref={ref}
      type={isPasswordVisible ? 'text' : 'password'}
      classes={classes}
      endAdornment={
        canSeePassword && (
          <InputAdornment position="end" className={classes?.inputAdornment}>
            <StyledIconButton
              onClick={handleTogglePasswordVisibilityClick}
              onMouseDown={handleTogglePasswordVisibilityMouseDown}
              className={classes?.togglePasswordVisibilityButton}
            >
              {isPasswordVisible ? (
                <EyeOffIcon
                  variant="filled"
                  className={classes?.visibilityOnIcon}
                />
              ) : (
                <EyeIcon
                  variant="filled"
                  className={classes?.visibilityOffIcon}
                />
              )}
            </StyledIconButton>
          </InputAdornment>
        )
      }
    />
  );
};

export default forwardRef(PasswordTextField);
