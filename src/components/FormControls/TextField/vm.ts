import type { KeyboardEvent, KeyboardEventHandler } from 'react';

export interface Props {
  onEnterKeyUp?: () => any;
  onKeyUp?: KeyboardEventHandler;
}

const useTextFieldVM = ({ onEnterKeyUp, onKeyUp }: Props) => {
  const handleKeyUp = (event: KeyboardEvent) => {
    if (event.key === 'Enter') onEnterKeyUp?.();
    onKeyUp?.(event);
  };

  return { handleKeyUp };
};

export default useTextFieldVM;
