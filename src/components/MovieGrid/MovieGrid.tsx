import type { Movie } from '../../types/movie';
import css from './MovieGrid.module.css';

interface MovieGridProps {
  movies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

const posterBaseUrl = 'https://image.tmdb.org/t/p/w342';

export default function MovieGrid({ movies, onMovieSelect }: MovieGridProps) {
  return (
    <ul className={css.grid}>
      {movies.map(movie => (
        <li key={movie.id}>
          <button
            className={css.card}
            type="button"
            onClick={() => onMovieSelect(movie)}
          >
            {movie.poster_path ? (
              <img
                className={css.poster}
                src={`${posterBaseUrl}${movie.poster_path}`}
                alt={`${movie.title} poster`}
                loading="lazy"
              />
            ) : (
              <span className={css.noPoster}>Poster unavailable</span>
            )}
            <span className={css.title}>{movie.title}</span>
            {movie.release_date && (
              <span className={css.year}>{movie.release_date.slice(0, 4)}</span>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}
