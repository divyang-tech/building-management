import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import type { FormValues } from './types';
import validationSchema from './validation';

export interface UseMedia {
  handleGoTOStep: (index: number) => void;
}

const useMedia = ({ handleGoTOStep }: UseMedia) => {
  const formMethods = useForm<FormValues>({
    defaultValues: { ongoingOffers: '' },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    handleGoTOStep(3);
  };

  return { formMethods, onSubmit };
};

export default useMedia;
