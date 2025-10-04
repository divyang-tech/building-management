import z from 'zod';

const validationSchema = z.object({
  registered_business_name: z.string().min(1, 'Registered business name is required'),
  years_of_experience: z.string().min(1, 'Years of experience is required'),
  website_url: z.string().url('Invalid URL').min(1, 'Website URL is required'),
  corporate_address: z.string().min(1, 'Corporate address is required'),
});

export default validationSchema;
