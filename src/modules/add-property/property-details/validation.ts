import z from 'zod';

const validationSchema = z.object({
  numberOfUnits: z.string().optional(),
  numberOfTowers: z.string().optional(),
  numberOfFloors: z.string().optional(),
  startingPrice: z.string().optional(),
  pricePerSqFt: z.string().optional(),
  bookingAmount: z.string().optional(),

  // Area details
  carpetArea: z.string().optional(),
  builtUpArea: z.string().optional(),
  plotSize: z.string().optional(),
  configurations: z.string().optional(),

  // Location
  nearbyLandmarks: z.string().optional(),
  connectivity: z.string().optional(),

  // Payment Plan
  paymentPlans: z.string().optional(),
  possessionTimeline: z.string().optional(), // e.g., "Apartment", "Villa"
});

export default validationSchema;
