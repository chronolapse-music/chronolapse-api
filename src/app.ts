import express from 'express';

import { errorHandler } from './shared/middlewares/error-handler.js';
import { notFound } from './shared/middlewares/not-found.js';

import artistRoutes from './modules/artists/artist.routes.js';

const app = express();

app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  return res.status(200).json({
    status: 'ok',
    message: 'Chronolapse API is running',
  });
});

app.use('/api/v1/artists', artistRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
