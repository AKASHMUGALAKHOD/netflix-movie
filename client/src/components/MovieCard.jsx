import React, { useState } from 'react';

const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  return (
    <div
      className="relative flex-none w-[140px] md:w-[180px] lg:w-[220px] movie-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[2/3] rounded overflow-hidden bg-gray-800 shadow-lg">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        
        {/* Netflix Logo Overlay on Image */}
        {isHovered && (
          <div className="absolute top-2 left-2">
            <span className="text-netflix-red font-bold text-xs bg-black/50 px-1 rounded">
              NETFLIX
            </span>
          </div>
        )}
        
        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-black/90 flex flex-col justify-end p-3 transition-all duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <h3 className="text-white font-bold text-sm mb-2 line-clamp-2">
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-green-400 font-bold">
              {rating} Rating
            </span>
            <span className="text-gray-400">
              {movie.release_date?.substring(0, 4) || '2024'}
            </span>
          </div>
          <p className="text-gray-300 text-xs line-clamp-3 leading-relaxed">
            {movie.overview}
          </p>
          <button className="mt-3 bg-white text-black text-xs font-bold py-1.5 px-3 rounded hover:bg-gray-200 transition">
            Watch Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
