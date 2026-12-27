import type { z } from 'zod';

import type {
  musicBrainzArtistSchema,
  musicBrainzArtistSearchSchema,
} from './musicbrainz.schemas.js';

export type MusicBrainzArtist = z.infer<typeof musicBrainzArtistSchema>;

export type MusicBrainzArtistSearchResponse = z.infer<typeof musicBrainzArtistSearchSchema>;
