import express from 'express';

const app = express();

app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  return res.status(200).json({
    status: 'ok',
    message: 'Chronolapse API is running',
  });
});

export default app;
