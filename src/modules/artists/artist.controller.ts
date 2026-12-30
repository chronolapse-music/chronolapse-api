import type { Request, Response, NextFunction } from 'express';

import { AppError } from '../../shared/errors/app-error.js';
import { artistIdSchema, artistSearchSchema } from './artist.schema.js';
import { findArtistById, findArtists } from './artist.service.js';

export async function searchArtistsController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = artistSearchSchema.safeParse(req.query);

    if (!result.success) {
      throw new AppError('Invalid artist search parameters', 400, 'INVALID_SEARCH_PARAMS');
    }

    const artists = await findArtists(result.data);

    res.status(200).json(artists);
  } catch (error) {
    next(error);
  }
}

export async function getArtistController(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const result = artistIdSchema.safeParse(req.params);

    if (!result.success) {
      throw new AppError('Invalid artist ID', 400, 'INVALID_ARTIST_ID');
    }

    const artist = await findArtistById(result.data.id);

    res.status(200).json({
      data: artist,
    });
  } catch (error) {
    next(error);
  }
}
