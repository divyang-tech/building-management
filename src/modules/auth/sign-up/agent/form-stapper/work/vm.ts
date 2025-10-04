import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { useAuthContext } from '../../../../Context';
import type { FormValues } from './types';
import validationSchema from './validation';

export interface UseWork {
  handleCurrentFormStep: (step: number) => void;
}

const useWork = ({ handleCurrentFormStep }: UseWork) => {
  const { email } = useAuthContext();

  const formMethods = useForm<FormValues>({
    defaultValues: {
      corporate_address: '',
      registered_business_name: '',
      website_url: '',
      years_of_experience: '',
    },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    handleCurrentFormStep(2);
  };

  return { formMethods, onSubmit };
};

export default useWork;
