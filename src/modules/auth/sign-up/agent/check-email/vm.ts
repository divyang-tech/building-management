import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { checkSignUpEmail } from '../../../../../db/auth/actions';
import { useRequestDispatch } from '../../../../../db/request-action';
import { useAuthContext } from '../../../Context';
import { CurrentScreen } from '../types';
import type { FormValues } from './types';
import validationSchema from './validation';

export interface UseCheckEmail {
  handleCurrentScreen: (screen: CurrentScreen) => void;
  handleCurrentFormStep: (step: number) => void;
}

const useCheckEmail = ({ handleCurrentScreen }: UseCheckEmail) => {
  const { setEmail } = useAuthContext();

  const dispatch = useRequestDispatch();

  const formMethods = useForm<FormValues>({
    defaultValues: { email: '' },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setEmail(data.email);
    console.log(data, '>>>>>>>>>>> data');
    try {
      const response = await dispatch(checkSignUpEmail, { email: data.email });
      //   console.log(response, '>>>>>>>>>>> response');
      handleCurrentScreen(CurrentScreen.Form);
    } catch (err) {
      console.log(err);
    }
  };

  return { formMethods, onSubmit };
};

export default useCheckEmail;
