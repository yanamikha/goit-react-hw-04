import { useEffect } from 'react';
import type { MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import type { Movie } from '../../types/movie';
import css from './MovieModal.module.css';

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

const imageBaseUrl = 'https://image.tmdb.org/t/p/w1280';

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleBackdropClick = (): void => {
    onClose();
  };

  const handleModalClick = (event: MouseEvent<HTMLDivElement>): void => {
    event.stopPropagation();
  };

  return createPortal(
    <div className={css.overlay} onClick={handleBackdropClick}>
      <div
        className={css.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-modal-title"
        onClick={handleModalClick}
      >
        <button
          className={css.close}
          type="button"
          onClick={onClose}
          aria-label="Close movie details"
        >
          ×
        </button>
        {movie.backdrop_path && (
          <img
            className={css.backdrop}
            src={`${imageBaseUrl}${movie.backdrop_path}`}
            alt={`${movie.title} backdrop`}
          />
        )}
        <div className={css.details}>
          <h2 id="movie-modal-title">{movie.title}</h2>
          {movie.release_date && <p>Release date: {movie.release_date}</p>}
          <p>Rating: {movie.vote_average.toFixed(1)} / 10</p>
          <p>{movie.overview || 'No overview available.'}</p>
        </div>
      </div>
    </div>,
    document.body
  );
}
