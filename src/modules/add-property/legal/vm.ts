import { type SubmitHandler, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

export interface UseLegal {
  handleGoTOStep: (index: number) => void;
}

const useLegal = ({ handleGoTOStep }: UseLegal) => {
  return {};
};

export default useLegal;
