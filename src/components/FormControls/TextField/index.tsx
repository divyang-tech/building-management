import { forwardRef, type Ref } from 'react';

import TextFieldBase, {
  type Props as TextFieldBaseProps,
} from '../TextFieldBase';
import useTextFieldVM, { type Props as VMProps } from './vm';

export interface Props
  extends Omit<TextFieldBaseProps, 'inputProps' | 'onKeyUp'>,
    VMProps {}

const TextField = (
  { onEnterKeyUp, onKeyUp, ...props }: Props,
  ref: Ref<HTMLDivElement>
) => {
  const { handleKeyUp } = useTextFieldVM({ onEnterKeyUp, onKeyUp });

  return <TextFieldBase {...props} ref={ref} onKeyUp={handleKeyUp} />;
};

export default forwardRef(TextField);
