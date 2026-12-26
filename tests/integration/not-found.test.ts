import { describe, it, expect } from 'vitest';
import request from 'supertest';

import app from '../../src/app.js';

describe('Not found middleware', () => {
  it('should return 404 when a route does not exist', async () => {
    const response = await request(app).get('/api/v1/andre-matos');

    expect(response.status).toBe(404);

    expect(response.body).toEqual({
      error: {
        code: 'NOT_FOUND',
        message: 'Route GET /api/v1/andre-matos not found',
      },
    });
  });
});
