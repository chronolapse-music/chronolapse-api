import type { z } from 'zod';

import type { artistAlbumsQuerySchema, artistSearchSchema } from './artist.schema.js';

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

export type ArtistArea = {
  id: string;
  name: string;
};

export type ArtistAlias = {
  name: string;
  sortName: string | null;
  type: string | null;
  locale: string | null;
};

export type ArtistDetails = Omit<Artist, 'score'> & {
  gender: string | null;
  area: ArtistArea | null;
  beginArea: ArtistArea | null;
  endArea: ArtistArea | null;
  aliases: ArtistAlias[];
};

export type ArtistAlbumsQuery = z.infer<typeof artistAlbumsQuerySchema>;

export type AlbumSummary = {
  id: string;
  title: string;
  firstReleaseDate: string | null;
  primaryType: string | null;
  secondaryTypes: string[];
  disambiguation: string | null;
};

export type ArtistAlbumsResponse = {
  data: AlbumSummary[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
  };
};
