import { z } from 'zod';

export const artistSearchSchema = z.object({
  search: z.string().trim().min(2).max(100),

  limit: z
    .string()
    .regex(/^\d+$/)
    .default('10')
    .transform(Number)
    .pipe(z.number().int().min(1).max(100)),

  offset: z
    .string()
    .regex(/^\d+$/)
    .default('0')
    .transform(Number)
    .pipe(z.number().int().nonnegative()),
});

export const artistIdSchema = z.object({
  id: z.string().uuid(),
});

export const artistAlbumsQuerySchema = artistSearchSchema.pick({
  limit: true,
  offset: true,
});
