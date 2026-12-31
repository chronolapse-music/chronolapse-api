import { Router } from 'express';
import {
  getArtistAlbumsController,
  getArtistController,
  searchArtistsController,
} from './artist.controller.js';

const router = Router();

router.get('/', searchArtistsController);
router.get('/:id/albums', getArtistAlbumsController);
router.get('/:id', getArtistController);

export default router;
