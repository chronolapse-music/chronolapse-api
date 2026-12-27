import { searchArtists } from '../../integrations/musicbrainz/musicbrainz.client.js';

import type { ArtistSearchQuery, ArtistSearchResponse } from './artist.types.js';

export async function findArtists(params: ArtistSearchQuery): Promise<ArtistSearchResponse> {
  const result = await searchArtists(params.search, params.limit, params.offset);

  return {
    data: result.artists.map((artist) => ({
      id: artist.id,
      name: artist.name,
      sortName: artist['sort-name'] ?? null,
      type: artist.type ?? null,
      country: artist.country ?? null,
      disambiguation: artist.disambiguation ?? null,
      score: artist.score,

      lifeSpan: artist['life-span']
        ? {
            begin: artist['life-span'].begin ?? null,
            end: artist['life-span'].end ?? null,
            ended: artist['life-span'].ended ?? null,
          }
        : null,

      tags: artist.tags ?? [],
    })),

    pagination: {
      total: result.count,
      limit: params.limit,
      offset: result.offset,
    },
  };
}
