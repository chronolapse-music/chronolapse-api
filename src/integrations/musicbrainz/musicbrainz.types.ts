import type { z } from 'zod';

import type {
  musicBrainzArtistSchema,
  musicBrainzArtistSearchSchema,
  musicBrainzArtistDetailsSchema,
  musicBrainzReleaseGroupBrowseSchema,
  musicBrainzReleaseGroupSchema,
} from './musicbrainz.schemas.js';

export type MusicBrainzArtist = z.infer<typeof musicBrainzArtistSchema>;

export type MusicBrainzArtistSearchResponse = z.infer<typeof musicBrainzArtistSearchSchema>;

export type MusicBrainzArtistDetails = z.infer<typeof musicBrainzArtistDetailsSchema>;

export type MusicBrainzReleaseGroup = z.infer<typeof musicBrainzReleaseGroupSchema>;

export type MusicBrainzReleaseGroupBrowseResponse = z.infer<
  typeof musicBrainzReleaseGroupBrowseSchema
>;
