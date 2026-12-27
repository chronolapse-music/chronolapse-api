import { z } from 'zod';

export const musicBrainzTagSchema = z.object({
  name: z.string(),
  count: z.number().int(),
});

export const musicBrainzLifeSpanSchema = z.object({
  begin: z.string().nullish(),
  end: z.string().nullish(),
  ended: z.boolean().nullish(),
});

export const musicBrainzArtistSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  'sort-name': z.string().nullish(),
  type: z.string().nullish(),
  country: z.string().nullish(),
  disambiguation: z.string().nullish(),
  score: z.number().min(0).max(100),
  'life-span': musicBrainzLifeSpanSchema.nullish(),
  tags: z.array(musicBrainzTagSchema).optional(),
});

export const musicBrainzArtistSearchSchema = z.object({
  count: z.number().int().nonnegative(),
  offset: z.number().int().nonnegative(),
  artists: z.array(musicBrainzArtistSchema),
});
