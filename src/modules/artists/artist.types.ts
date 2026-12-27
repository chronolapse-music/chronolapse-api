import type { z } from 'zod';

import type { artistSearchSchema } from './artist.schema.js';

export type ArtistSearchQuery = z.infer<typeof artistSearchSchema>;

export type Artist = {
  id: string;
  name: string;
  sortName: string | null;
  type: string | null;
  country: string | null;
  disambiguation: string | null;
  score: number;
  lifeSpan: {
    begin: string | null;
    end: string | null;
    ended: boolean | null;
  } | null;
  tags: {
    name: string;
    count: number;
  }[];
};

export type ArtistSearchResponse = {
  data: Artist[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
  };
};
