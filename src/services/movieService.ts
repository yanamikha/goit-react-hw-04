import axios from 'axios';
import type { Movie } from '../types/movie';

interface MovieSearchResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`
  },
  params: {
    language: 'en-US'
  }
});

export async function getMovies(
  query: string,
  page: number
): Promise<MovieSearchResponse> {
  const { data } = await api.get<MovieSearchResponse>('/search/movie', {
    params: { query, page }
  });
  return data;
}
