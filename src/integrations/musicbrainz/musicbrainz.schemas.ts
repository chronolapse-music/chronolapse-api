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

export const musicBrainzAreaSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
});

export const musicBrainzAliasSchema = z.object({
  name: z.string(),
  'sort-name': z.string().nullish(),
  type: z.string().nullish(),
  locale: z.string().nullish(),
});

export const musicBrainzArtistDetailsSchema = musicBrainzArtistSchema
  .omit({
    score: true,
  })
  .extend({
    gender: z.string().nullish(),
    area: musicBrainzAreaSchema.nullish(),
    'begin-area': musicBrainzAreaSchema.nullish(),
    'end-area': musicBrainzAreaSchema.nullish(),
    aliases: z.array(musicBrainzAliasSchema).optional(),
  });

export const musicBrainzReleaseGroupSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  'first-release-date': z.string().nullish(),
  'primary-type': z.string().nullish(),
  'secondary-types': z.array(z.string()).default([]),
  disambiguation: z.string().nullish(),
});

export const musicBrainzReleaseGroupBrowseSchema = z.object({
  'release-group-count': z.number().int().nonnegative(),
  'release-group-offset': z.number().int().nonnegative(),
  'release-groups': z.array(musicBrainzReleaseGroupSchema),
});
