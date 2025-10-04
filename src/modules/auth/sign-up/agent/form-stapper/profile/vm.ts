import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { useAuthContext } from '../../../../Context';
import type { FormValues } from './types';
import validationSchema from './validation';

export interface UseProfile {
  handleCurrentFormStep: (step: number) => void;
}

const useProfile = ({ handleCurrentFormStep }: UseProfile) => {
  const { email } = useAuthContext();

  const formMethods = useForm<FormValues>({
    defaultValues: {
      first_name: '',
      last_name: '',
      phone_number: '',
      password: '',
      confirmPassword: '',
      title: '',
    },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    handleCurrentFormStep(1);
  };

  return { formMethods, onSubmit };
};

export default useProfile;
