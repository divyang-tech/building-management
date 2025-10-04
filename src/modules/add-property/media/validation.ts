import z from 'zod';

const validationSchema = z.object({
  ongoingOffers: z.string().optional(),
});

export default validationSchema;
