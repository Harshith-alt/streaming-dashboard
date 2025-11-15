import { getMovieById } from '@/lib/tmdb';
import Image from 'next/image';
import { notFound } from 'next/navigation'; // Import the notFound function

interface MoviePageParams {
  params: {
    id: string;
  };
}

export default async function MoviePage({ params }: MoviePageParams) {
  let movie;
  try {
    // Attempt to fetch the movie data
    movie = await getMovieById(params.id);
  } catch (error) {
    // If an error occurs (e.g., movie not found), render the 404 page
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <div className="relative aspect-[2/3] rounded-lg overflow-hidden">
            {movie.poster_path ? (
              <Image
                src={`https://image.tmdb.org/t/p/w780${movie.poster_path}`}
                alt={movie.title}
                fill
                className="object-cover"
                priority // Add priority as this is the main image
              />
            ) : (
              <div className="bg-gray-800 w-full h-full flex items-center justify-center">
                <p>No Image</p>
              </div>
            )}
          </div>
        </div>
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold mb-2">{movie.title}</h1>
          <div className="flex items-center space-x-4 mb-4 text-gray-400">
            <span>{movie.release_date?.split('-')[0] || 'N/A'}</span>
            <span>•</span>
            <span>{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : 'N/A'}</span>
            <span>•</span>
            <span className="font-bold text-yellow-400">Rating: {movie.vote_average.toFixed(1)} / 10</span>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            {movie.genres.map(genre => (
              <span key={genre.id} className="bg-gray-800 text-gray-300 px-3 py-1 text-sm rounded-full">
                {genre.name}
              </span>
            ))}
          </div>
          <h2 className="text-2xl font-semibold mb-3">Overview</h2>
          <p className="text-gray-300 leading-relaxed">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}
