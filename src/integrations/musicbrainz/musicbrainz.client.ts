import { setTimeout as delay } from 'node:timers/promises';

import { AppError } from '../../shared/errors/app-error.js';
import { musicBrainzArtistSearchSchema } from './musicbrainz.schemas.js';
import type { MusicBrainzArtistSearchResponse } from './musicbrainz.types.js';

import { MemoryCache } from '../../shared/cache/memory-cache.js';

const baseUrl = 'https://musicbrainz.org/ws/2/';

const userAgent = 'ChronolapseMusic/0.1.0 (https://github.com/chronolapse-music/chronolapse-api)';

let requestQueue: Promise<void> = Promise.resolve();

const artistCache = new MemoryCache<MusicBrainzArtistSearchResponse>(5 * 60 * 1000, 500);

export function fetchArtists(
  query: string,
  limit = 10,
  offset = 0,
): Promise<MusicBrainzArtistSearchResponse> {
  const task = requestQueue.then(async () => {
    const url = new URL('artist', baseUrl);

    url.searchParams.set('query', query);
    url.searchParams.set('fmt', 'json');
    url.searchParams.set('limit', String(limit));
    url.searchParams.set('offset', String(offset));

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': userAgent,
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(10000),
      });

      if (response.status === 503) {
        throw new AppError(
          'MusicBrainz is temporarily unavailable',
          503,
          'MUSICBRAINZ_UNAVAILABLE',
        );
      }

      if (!response.ok) {
        console.error('MusicBrainz request failed', {
          url: response.url,
          status: response.status,
          statusText: response.statusText,
          body: (await response.text()).slice(0, 1000),
        });

        throw new AppError('MusicBrainz request failed', 502, 'MUSICBRAINZ_API_ERROR');
      }

      const data: unknown = await response.json();

      return musicBrainzArtistSearchSchema.parse(data);
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError('Unable to retrieve MusicBrainz data', 502, 'MUSICBRAINZ_API_ERROR');
    }
  });

  requestQueue = task.then(
    () => delay(1000),
    () => delay(1000),
  );

  return task;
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
