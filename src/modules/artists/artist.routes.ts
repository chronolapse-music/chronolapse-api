import { Router } from 'express';
import { getArtistController, searchArtistsController } from './artist.controller.js';

const router = Router();

router.get('/', searchArtistsController);
router.get('/:id', getArtistController);

export default router;
