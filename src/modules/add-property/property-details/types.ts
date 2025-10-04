import z from 'zod';

import validationSchema from './validation';

export type FormValues = z.infer<typeof validationSchema>;
