import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { useAuthContext } from '../../../../Context';
import type { FormValues } from './types';
import validationSchema from './validation';

export interface UseLocation {
  handleCurrentFormStep: (step: number) => void;
}

const useLocation = ({ handleCurrentFormStep }: UseLocation) => {
  const { email } = useAuthContext();

  const formMethods = useForm<FormValues>({
    defaultValues: { address: '', city: '', state: '', zip_code: '', country: '' },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    handleCurrentFormStep(3);
  };

  return { formMethods, onSubmit };
};

export default useLocation;
