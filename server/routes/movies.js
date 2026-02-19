const express = require('express');
const axios = require('axios');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

const TMDB_BASE_URL = process.env.TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const TMDB_API_KEY = process.env.TMDB_API_KEY;

// Helper function to fetch from TMDb
const fetchFromTMDB = async (endpoint, params = {}) => {
  try {
    const response = await axios.get(`${TMDB_BASE_URL}${endpoint}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: 'en-US',
        ...params
      }
    });
    return response.data;
  } catch (err) {
    console.error(`TMDb API error for ${endpoint}:`, err.message);
    throw err;
  }
};

// GET /api/movies/trending - Get trending movies
router.get('/trending', authMiddleware, async (req, res) => {
  try {
    const data = await fetchFromTMDB('/trending/movie/week');
    res.json(data);
  } catch (err) {
    res.status(500).json({ 
      message: 'Failed to fetch trending movies',
      error: err.message 
    });
  }
});

// GET /api/movies/top-rated - Get top rated movies
router.get('/top-rated', authMiddleware, async (req, res) => {
  try {
    const data = await fetchFromTMDB('/movie/top_rated');
    res.json(data);
  } catch (err) {
    res.status(500).json({ 
      message: 'Failed to fetch top rated movies',
      error: err.message 
    });
  }
});

// GET /api/movies/popular - Get popular movies
router.get('/popular', authMiddleware, async (req, res) => {
  try {
    const data = await fetchFromTMDB('/movie/popular');
    res.json(data);
  } catch (err) {
    res.status(500).json({ 
      message: 'Failed to fetch popular movies',
      error: err.message 
    });
  }
});

// GET /api/movies/upcoming - Get upcoming movies
router.get('/upcoming', authMiddleware, async (req, res) => {
  try {
    const data = await fetchFromTMDB('/movie/upcoming');
    res.json(data);
  } catch (err) {
    res.status(500).json({ 
      message: 'Failed to fetch upcoming movies',
      error: err.message 
    });
  }
});

module.exports = router;
