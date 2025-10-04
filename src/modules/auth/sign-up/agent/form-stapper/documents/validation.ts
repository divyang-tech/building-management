import z from 'zod';

const validationSchema = z.object({
  rera_registration_number: z.string().min(1, 'RERA registration number is required'),
  gst_tax_id: z.string().min(1, 'GST tax ID is required'),
});

export default validationSchema;
