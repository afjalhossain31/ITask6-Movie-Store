const express = require('express');
const cors = require('cors');
const { generateMovies } = require('./utils/generator');

const app = express();
app.use(cors());

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Movie Store API is running' });
});

app.get('/api/movies', (req, res) => {
  const {
    locale = 'en-US',
    seed = '123456789012',
    likes = '0',
    reviews = '0',
    page = '1',
    pageSize = '20',
  } = req.query;

  const movies = generateMovies({
    locale,
    seed: String(seed),
    likesAvg: Math.min(10, Math.max(0, parseFloat(likes) || 0)),
    reviewsAvg: Math.min(10, Math.max(0, parseFloat(reviews) || 0)),
    page: Math.max(1, parseInt(page, 10) || 1),
    pageSize: Math.min(50, Math.max(1, parseInt(pageSize, 10) || 20)),
  });

  res.json({ page: Number(page), movies });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API link: http://localhost:${PORT}/api/movies`);
});