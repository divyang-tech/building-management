import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import type { FormValues } from './types';
import validationSchema from './validation';

export interface UsePropertyDetails {
  handleGoTOStep: (index: number) => void;
}

const usePropertyDetails = ({ handleGoTOStep }: UsePropertyDetails) => {
  const formMethods = useForm<FormValues>({
    defaultValues: {
      numberOfUnits: '',
      numberOfTowers: '',
      numberOfFloors: '',
      startingPrice: '',
      pricePerSqFt: '',
      bookingAmount: '',
      carpetArea: '',
      builtUpArea: '',
      plotSize: '',
      configurations: '',
      nearbyLandmarks: '',
      connectivity: '',
      paymentPlans: '',
      possessionTimeline: '',
    },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    handleGoTOStep(2);
  };

  return { formMethods, onSubmit };
};

export default usePropertyDetails;
