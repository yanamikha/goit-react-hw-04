import Modal from 'react-modal';
import type { Movie } from '../../types/movie';
import css from './MovieModal.module.css';

Modal.setAppElement('#root');

interface MovieModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function MovieModal({
  movie,
  isOpen,
  onClose
}: MovieModalProps) {
  if (!movie) return null;
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={css.modal}
      overlayClassName={css.overlay}
      contentLabel={`${movie.title} details`}
    >
      <button
        className={css.close}
        type="button"
        onClick={onClose}
        aria-label="Close movie details"
      >
        ×
      </button>
      {movie.poster_path && (
        <img
          className={css.poster}
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={`${movie.title} poster`}
        />
      )}
      <div className={css.details}>
        <h2>{movie.title}</h2>
        {movie.release_date && <p>Release date: {movie.release_date}</p>}
        <p>Rating: {movie.vote_average.toFixed(1)} / 10</p>
        <p>{movie.overview || 'No overview available.'}</p>
      </div>
    </Modal>
  );
}
