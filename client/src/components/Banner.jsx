import React, { useState, useEffect } from 'react';
import { moviesAPI } from '../services/api';

const Banner = () => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrendingMovie = async () => {
      try {
        const response = await moviesAPI.getTrending();
        // Get a random movie from the top 5 trending
        const movies = response.data.results.slice(0, 5);
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        setMovie(randomMovie);
      } catch (err) {
        console.error('Error fetching trending movie:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingMovie();
  }, []);

  if (loading) {
    return (
      <div className="h-[70vh] md:h-[85vh] bg-gray-900 animate-pulse">
        <div className="h-full flex items-center px-4 md:px-20">
          <div className="w-1/2 space-y-4">
            <div className="h-12 bg-gray-800 rounded w-3/4"></div>
            <div className="h-4 bg-gray-800 rounded w-full"></div>
            <div className="h-4 bg-gray-800 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) return null;

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : 'https://via.placeholder.com/1920x1080?text=No+Image';

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <div className="relative h-[70vh] md:h-[85vh]">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backdropUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30"></div>

      {/* Content */}
      <div className="relative h-full flex items-center px-4 md:px-20 pt-24">
        <div className="max-w-2xl space-y-5">
          {/* Series Badge */}
          <div className="flex items-center space-x-2">
            <span className="text-netflix-red font-bold text-lg">N</span>
            <span className="text-gray-300 text-sm tracking-widest uppercase">Series</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-7xl font-bold text-white drop-shadow-2xl leading-tight">
            {movie.title}
          </h1>
          
          {/* Rating Info */}
          <div className="flex items-center space-x-4 text-sm md:text-base">
            <span className="bg-yellow-500 text-black font-bold px-2 py-0.5 text-xs rounded">
              IMDb
            </span>
            <span className="text-white font-semibold">
              {rating}/10
            </span>
            <span className="text-netflix-red font-semibold">
              2B+ Streams
            </span>
          </div>
          
          {/* Overview */}
          <p className="text-white/90 text-sm md:text-lg line-clamp-3 drop-shadow-md max-w-xl">
            {movie.overview}
          </p>
          
          {/* Buttons */}
          <div className="flex items-center space-x-4 pt-4">
            <button className="bg-white text-black px-8 py-3 rounded font-bold text-lg hover:bg-white/90 transition duration-200 flex items-center space-x-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              <span>Play</span>
            </button>
            
            <button className="bg-gray-500/70 text-white px-8 py-3 rounded font-bold text-lg hover:bg-gray-500/50 transition duration-200 flex items-center space-x-2 backdrop-blur-sm">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Watch Trailer</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
