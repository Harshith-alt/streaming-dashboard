import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  if (!movie.poster_path) return null;

  return (
    <Link href={`/movie/${movie.id}`} className="block group">
        <div className="relative aspect-[2/3] min-w-[180px] rounded-md overflow-hidden transition-transform duration-300 group-hover:scale-105">
            <Image
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 33vw, (max-width: 1200px) 20vw, 15vw"
            />
        </div>
    </Link>
  );
}