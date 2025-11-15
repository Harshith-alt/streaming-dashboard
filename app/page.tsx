import { getPopularMovies, getTopRatedMovies, getNowPlayingMovies } from '@/lib/tmdb';
import HeroBanner from './components/HeroBanner';
import MovieRow from './components/MovieRow';

export default async function HomePage() {
  const [popularMovies, topRatedMovies, nowPlayingMovies] = await Promise.all([
    getPopularMovies(),
    getTopRatedMovies(),
    getNowPlayingMovies(),
  ]);

  const heroMovie = popularMovies[0];

  return (
    <div>
      <HeroBanner movie={heroMovie} />
      <div className="container mx-auto px-4 py-8">
        <MovieRow movies={popularMovies} categoryTitle="Popular" />
        <MovieRow movies={topRatedMovies} categoryTitle="Top Rated" />
        <MovieRow movies={nowPlayingMovies} categoryTitle="Now Playing" />
      </div>
    </div>
  );
}