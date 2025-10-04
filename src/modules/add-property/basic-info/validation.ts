import z from 'zod';

const validationSchema = z.object({
  projectName: z.string().optional(),
  developer: z.string().optional(),
  city: z.string().optional(),
  area: z.string().optional(),
  pinCode: z.string().optional(),
  projectType: z.string().optional(), // e.g., "Residential", "Commercial"
  stage: z.string().optional(), // e.g., "Pre launch"
  reraNumber: z.string().optional(),
  propertyType: z.string().optional(), // e.g., "Apartment", "Villa"
});

export default validationSchema;
