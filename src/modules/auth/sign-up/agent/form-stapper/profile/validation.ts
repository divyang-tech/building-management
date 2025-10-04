import z from 'zod';

const validationSchema = z
  .object({
    first_name: z
      .string()
      .min(1, 'First name is required')
      .max(50, 'First name must be at most 50 characters'),
    last_name: z.string().min(1, 'Last name is required').max(50, 'Last name must be at most 50 characters'),
    phone_number: z
      .string()
      .min(1, 'Phone number is required')
      .max(15, 'Phone number must be at most 15 characters'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Confirm Password must be at least 8 characters'),
    title: z.string().min(1, 'Title is required'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export default validationSchema;
