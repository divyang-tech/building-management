import z from 'zod';

import type validationSchema from './validation';

export type FormValues = z.infer<typeof validationSchema>;
