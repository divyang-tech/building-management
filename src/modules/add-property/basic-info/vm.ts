import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import type { FormValues } from './types';
import validationSchema from './validation';

export interface UseBasicInfo {
  handleGoTOStep: (index: number) => void;
}

const useBasicInfo = ({ handleGoTOStep }: UseBasicInfo) => {
  const formMethods = useForm<FormValues>({
    defaultValues: {
      area: '',
      city: '',
      developer: '',
      pinCode: '',
      projectName: '',
      projectType: '',
      propertyType: '',
      reraNumber: '',
      stage: '',
    },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    handleGoTOStep(1);
  };

  return { formMethods, onSubmit };
};

export default useBasicInfo;
