import { Router } from 'express';
import { searchArtistsController } from './artist.controller.js';

const router = Router();

router.get('/', searchArtistsController);

export default router;
