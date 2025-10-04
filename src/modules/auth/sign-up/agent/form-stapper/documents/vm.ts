import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import { useAuthContext } from '../../../../Context';
import type { FormValues } from './types';
import validationSchema from './validation';
import { useNavigate } from 'react-router-dom';
import routes from '../../../../../../routes/routes';

export interface UseDocuments {
  handleCurrentFormStep: (step: number) => void;
}

const useDocuments = ({ handleCurrentFormStep }: UseDocuments) => {
  const { email } = useAuthContext();

  const navigate = useNavigate();

  const formMethods = useForm<FormValues>({
    defaultValues: { rera_registration_number: '', gst_tax_id: '' },
    resolver: zodResolver(validationSchema),
    mode: 'all',
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    console.log(data, '>>>>>>>>>>> data');
    navigate(routes.login.url({}), { replace: true });
  };

  return { formMethods, onSubmit, email };
};

export default useDocuments;
