import type { MovieSearchResponse } from '../types/movie';
import axios from 'axios';

export async function getMovies(
  query: string,
  page: number
): Promise<MovieSearchResponse> {
  const { data } = await axios.get<MovieSearchResponse>('/api/movies', {
    params: { query, page }
  });
  return data;
}
