import { beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';

import app from '../../src/app.js';
import { AppError } from '../../src/shared/errors/app-error.js';
import { searchArtists } from '../../src/integrations/musicbrainz/musicbrainz.client.js';

vi.mock('../../src/integrations/musicbrainz/musicbrainz.client.js');

const mockSearchArtists = vi.mocked(searchArtists);

describe('Artists endpoint', () => {
  beforeEach(() => {
    mockSearchArtists.mockReset();
  });

  it('should return artists matching the search', async () => {
    mockSearchArtists.mockResolvedValue({
      count: 1,
      offset: 0,
      artists: [
        {
          id: '69b907ad-f897-4461-8d66-6592843b2ca2',
          name: 'Andre Matos',
          'sort-name': 'Matos, Andre',
          country: 'BR',
          type: 'Person',
          score: 100,
        },
      ],
    });

    const response = await request(app).get('/api/v1/artists').query({
      search: 'Andre Matos',
      limit: 5,
    });

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(1);
    expect(response.body.data[0].name).toBe('Andre Matos');
    expect(response.body.data[0].sortName).toBe('Matos, Andre');

    expect(response.body.pagination).toEqual({
      total: 1,
      limit: 5,
      offset: 0,
    });

    expect(mockSearchArtists).toHaveBeenCalledWith('Andre Matos', 5, 0);
  });

  it('should reject invalid search parameters', async () => {
    const response = await request(app).get('/api/v1/artists').query({
      search: 'Angra',
      limit: 'abc',
    });

    expect(response.status).toBe(400);
    expect(response.body.error.code).toBe('INVALID_SEARCH_PARAMS');

    expect(mockSearchArtists).not.toHaveBeenCalled();
  });

  it('should handle MusicBrainz unavailability', async () => {
    mockSearchArtists.mockRejectedValue(
      new AppError('MusicBrainz is temporarily unavailable', 503, 'MUSICBRAINZ_UNAVAILABLE'),
    );

    const response = await request(app).get('/api/v1/artists').query({
      search: 'Andre Matos',
    });

    expect(response.status).toBe(503);
    expect(response.body.error.code).toBe('MUSICBRAINZ_UNAVAILABLE');
  });
});
