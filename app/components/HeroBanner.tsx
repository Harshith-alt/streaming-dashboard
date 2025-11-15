import Image from 'next/image';
import { Movie } from '@/types/movie';

interface HeroBannerProps {
  movie: Movie;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  if (!movie || !movie.backdrop_path) {
    return <div className="h-96 bg-gray-900 flex items-center justify-center">No hero image available</div>;
  }

  return (
    <section className="relative h-[50vh] md:h-[70vh] w-full">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      <div className="absolute bottom-10 left-10 text-white">
        <h1 className="text-4xl md:text-6xl font-bold">{movie.title}</h1>
        <p className="max-w-xl mt-4 text-sm md:text-base hidden md:block">{movie.overview}</p>
      </div>
    </section>
  );
}