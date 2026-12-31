import { setTimeout as delay } from 'node:timers/promises';

import { AppError } from '../../shared/errors/app-error.js';
import {
  musicBrainzArtistDetailsSchema,
  musicBrainzArtistSearchSchema,
  musicBrainzReleaseGroupBrowseSchema,
} from './musicbrainz.schemas.js';
import type {
  MusicBrainzArtistDetails,
  MusicBrainzArtistSearchResponse,
  MusicBrainzReleaseGroupBrowseResponse,
} from './musicbrainz.types.js';
import type { ZodType } from 'zod';

import { MemoryCache } from '../../shared/cache/memory-cache.js';

const baseUrl = 'https://musicbrainz.org/ws/2/';

const userAgent = 'ChronolapseMusic/0.1.0 (https://github.com/chronolapse-music/chronolapse-api)';

let requestQueue: Promise<void> = Promise.resolve();

const artistCache = new MemoryCache<MusicBrainzArtistSearchResponse>(5 * 60 * 1000, 500);

function requestMusicBrainz<T>(url: URL, schema: ZodType<T>, notFoundError?: AppError): Promise<T> {
  const task = requestQueue.then(async () => {
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': userAgent,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(10000),
      });

      if (response.status === 404 && notFoundError) {
        throw notFoundError;
      }

      if (response.status === 503) {
        throw new AppError(
          'MusicBrainz is temporarily unavailable',
          503,
          'MUSICBRAINZ_UNAVAILABLE',
        );
      }

      if (!response.ok) {
        throw new AppError('MusicBrainz request failed', 502, 'MUSICBRAINZ_API_ERROR');
      }

      const data: unknown = await response.json();

      return schema.parse(data);
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      console.error('MusicBrainz integration error:', error);

      throw new AppError('Unable to retrieve MusicBrainz data', 502, 'MUSICBRAINZ_API_ERROR');
    }
  });

  requestQueue = task.then(
    () => delay(1000),
    () => delay(1000),
  );

  return task;
}

export async function fetchArtists(
  query: string,
  limit = 10,
  offset = 0,
): Promise<MusicBrainzArtistSearchResponse> {
  const url = new URL('artist', baseUrl);

  url.searchParams.set('query', query);
  url.searchParams.set('fmt', 'json');
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));

  return requestMusicBrainz(url, musicBrainzArtistSearchSchema);
}

export async function searchArtists(
  query: string,
  limit = 10,
  offset = 0,
): Promise<MusicBrainzArtistSearchResponse> {
  const cacheKey = JSON.stringify([query, limit, offset]);

  const cachedData = artistCache.get(cacheKey);

  if (cachedData !== undefined) {
    console.log('CACHE HIT:', cacheKey);

    return cachedData;
  }

  console.log('CACHE MISS:', cacheKey);

  const result = await fetchArtists(query, limit, offset);

  artistCache.set(cacheKey, result);

  return result;
}

const artistDetailsCache = new MemoryCache<MusicBrainzArtistDetails>(5 * 60 * 1000, 500);

export async function getArtistById(id: string): Promise<MusicBrainzArtistDetails> {
  const cachedData = artistDetailsCache.get(id);

  if (cachedData !== undefined) {
    return cachedData;
  }

  const url = new URL(`artist/${id}`, baseUrl);

  url.searchParams.set('fmt', 'json');
  url.searchParams.set('inc', 'aliases+tags');

  const result = await requestMusicBrainz(
    url,
    musicBrainzArtistDetailsSchema,
    new AppError('Artist not found', 404, 'ARTIST_NOT_FOUND'),
  );

  artistDetailsCache.set(id, result);

  return result;
}

const artistAlbumsCache = new MemoryCache<MusicBrainzReleaseGroupBrowseResponse>(
  5 * 60 * 1000,
  500,
);

export async function getArtistAlbums(
  artistId: string,
  limit = 10,
  offset = 0,
): Promise<MusicBrainzReleaseGroupBrowseResponse> {
  const cacheKey = JSON.stringify([artistId, limit, offset]);

  const cachedData = artistAlbumsCache.get(cacheKey);

  if (cachedData !== undefined) {
    return cachedData;
  }

  const url = new URL('release-group', baseUrl);

  url.searchParams.set('artist', artistId);
  url.searchParams.set('fmt', 'json');
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('offset', String(offset));

  const result = await requestMusicBrainz(url, musicBrainzReleaseGroupBrowseSchema);

  artistAlbumsCache.set(cacheKey, result);

  return result;
}
