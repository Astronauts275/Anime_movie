// components/common/MovieSection.jsx
import React from 'react';
import MovieCard from './MovieCard';

const MovieSection = ({ title, movies }) => {
  return (
    <div className="my-4 px-4">
      <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {movies.map((movie) => (
          <MovieCard key={movie._id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieSection;
