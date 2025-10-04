import type { JSX } from 'react';
import { type ElementType, forwardRef, type Ref } from 'react';

import clsx from 'clsx';

import SpinnerIcon from '../../icons/LoaderIcon';
import { buttonClasses, ButtonRoot, type Props } from './styles';
import useButtonVM from './vm';

export type { Props };

const Button = <C extends ElementType<any> = 'button'>(
  {
    variant = 'contained',
    color = 'primary',
    edge,
    startIcon,
    endIcon,
    disabled,
    children,
    className,
    classes,
    iconOnly,
    ...props
  }: Props<C>,
  ref: Ref<HTMLButtonElement>
) => {
  const { isLoading, handleClick } = useButtonVM(props);

  return (
    <ButtonRoot
      {...props}
      ref={ref}
      variant={variant}
      color={color}
      edge={edge}
      startIcon={iconOnly ? null : isLoading ? null : startIcon}
      endIcon={
        iconOnly ? null : isLoading ? (
          <SpinnerIcon className={classes?.spinner} classes={{ root: classes?.spinner }} />
        ) : (
          endIcon
        )
      }
      iconOnly={iconOnly}
      disabled={disabled || isLoading}
      onClick={handleClick}
      className={clsx(className, classes?.root, buttonClasses.root, {
        [buttonClasses.contained]: variant === 'contained',
        [buttonClasses.outlined]: variant === 'outlined',
        [buttonClasses.text]: variant === 'text',
        [buttonClasses.edgeStart]: edge === 'start',
        [buttonClasses.edgeEnd]: edge === 'end',
        [buttonClasses.disabled]: disabled || isLoading,
        [buttonClasses.loading]: isLoading,
      })}
      classes={{
        ...classes,
        startIcon: clsx(buttonClasses.startIcon, classes?.startIcon),
        endIcon: clsx(buttonClasses.endIcon, classes?.endIcon),
      }}
    >
      {iconOnly && isLoading ? (
        <SpinnerIcon className={classes?.spinner} classes={{ root: classes?.spinner }} />
      ) : (
        children
      )}
    </ButtonRoot>
  );
};

export default forwardRef(Button) as <C extends ElementType<any> = 'button'>(
  props: Props<C> & { ref?: Ref<HTMLButtonElement> }
) => JSX.Element;
