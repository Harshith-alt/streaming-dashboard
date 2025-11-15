import { ApiResponse, Movie, MovieDetail } from '@/types/movie';

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

// This check runs when the server starts. It's good, but let's add more logging.
if (!API_KEY) {
  throw new Error('TMDB_API_KEY is not defined in environment variables');
}

async function fetchFromTMDB<T>(endpoint: string): Promise<T> {
  // --- ADD THIS CONSOLE LOG FOR DEBUGGING ---
  console.log(`Fetching from TMDB. API Key present: ${!!API_KEY}`);
  // -----------------------------------------

  const url = `${API_BASE_URL}${endpoint}?api_key=${API_KEY}`;
  const response = await fetch(url, {
    next: { revalidate: 3600 } // Revalidate cache every hour
  });

  if (!response.ok) {
    // This will now be correctly caught by the page's try...catch block
    throw new Error(`Failed to fetch from TMDB: ${response.statusText}`);
  }
  return response.json();
}

export async function getPopularMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB<ApiResponse<Movie>>('/movie/popular');
  return data.results;
}

export async function getTopRatedMovies(): Promise<Movie[]> {
  const data = await fetchFromTMDB<ApiResponse<Movie>>('/movie/top_rated');
  return data.results;
}

export async function getNowPlayingMovies(): Promise<Movie[]> {
    const data = await fetchFromTMDB<ApiResponse<Movie>>('/movie/now_playing');
    return data.results;
}

export async function getMovieById(id: string): Promise<MovieDetail> {
  return fetchFromTMDB<MovieDetail>(`/movie/${id}`);
}

