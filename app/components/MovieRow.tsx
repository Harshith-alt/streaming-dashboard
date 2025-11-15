'use client';

import { Movie } from '@/types/movie';
import MovieCard from './MovieCard';

interface MovieRowProps {
  movies: Movie[];
  categoryTitle: string;
}

export default function MovieRow({ movies, categoryTitle }: MovieRowProps) {
  return (
    <section className="my-8">
      <h3 className="text-2xl font-semibold mb-4">{categoryTitle}</h3>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}