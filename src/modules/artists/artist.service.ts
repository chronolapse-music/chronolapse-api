import {
  getArtistAlbums,
  searchArtists,
} from '../../integrations/musicbrainz/musicbrainz.client.js';

import type {
  ArtistAlbumsQuery,
  ArtistAlbumsResponse,
  ArtistSearchQuery,
  ArtistSearchResponse,
} from './artist.types.js';

import { getArtistById } from '../../integrations/musicbrainz/musicbrainz.client.js';

import type { ArtistDetails } from './artist.types.js';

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

export async function findArtistById(id: string): Promise<ArtistDetails> {
  const artist = await getArtistById(id);

  return {
    id: artist.id,
    name: artist.name,
    sortName: artist['sort-name'] ?? null,
    type: artist.type ?? null,
    country: artist.country ?? null,
    disambiguation: artist.disambiguation ?? null,
    gender: artist.gender ?? null,

    lifeSpan: artist['life-span']
      ? {
          begin: artist['life-span'].begin ?? null,
          end: artist['life-span'].end ?? null,
          ended: artist['life-span'].ended ?? null,
        }
      : null,

    area: artist.area ?? null,
    beginArea: artist['begin-area'] ?? null,
    endArea: artist['end-area'] ?? null,
    tags: artist.tags ?? [],

    aliases: (artist.aliases ?? []).map((alias) => ({
      name: alias.name,
      sortName: alias['sort-name'] ?? null,
      type: alias.type ?? null,
      locale: alias.locale ?? null,
    })),
  };
}

export async function findArtistAlbums(
  artistId: string,
  params: ArtistAlbumsQuery,
): Promise<ArtistAlbumsResponse> {
  const result = await getArtistAlbums(artistId, params.limit, params.offset);

  return {
    data: result['release-groups'].map((album) => ({
      id: album.id,
      title: album.title,
      firstReleaseDate: album['first-release-date'] ?? null,
      primaryType: album['primary-type'] ?? null,
      secondaryTypes: album['secondary-types'],
      disambiguation: album.disambiguation || null,
    })),

    pagination: {
      total: result['release-group-count'],
      limit: params.limit,
      offset: result['release-group-offset'],
    },
  };
}
