import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ReactPaginateModule from 'react-paginate';
import type { ReactPaginateProps } from 'react-paginate';
import type { ComponentType } from 'react';
import { getMovies } from '../../services/movieService';
import type { Movie } from '../../types/movie';
import SearchBar from '../SearchBar/SearchBar';
import MovieGrid from '../MovieGrid/MovieGrid';
import MovieModal from '../MovieModal/MovieModal';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import css from './App.module.css';

type ModuleWithDefault<T> = { default: T };
const ReactPaginate =
  (
    ReactPaginateModule as unknown as ModuleWithDefault<
      ComponentType<ReactPaginateProps>
    >
  ).default ??
  (ReactPaginateModule as unknown as ComponentType<ReactPaginateProps>);

export default function App() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => getMovies(query, page),
    enabled: Boolean(query),
    staleTime: 5 * 60 * 1000
  });

  const handleSearch = (value: string): void => {
    setQuery(value);
    setPage(1);
  };

  return (
    <div className={css.app}>
      <SearchBar onSearch={handleSearch} />
      <main className={css.main}>
        {!query && (
          <p className={css.message}>Search for a movie to get started.</p>
        )}
        {isLoading && <Loader />}
        {isError && <ErrorMessage message={error.message} />}
        {data && data.results.length === 0 && (
          <p className={css.message}>No movies found. Try another search.</p>
        )}
        {data && data.results.length > 0 && (
          <MovieGrid movies={data.results} onMovieSelect={setSelectedMovie} />
        )}
        {data && data.total_pages > 1 && (
          <ReactPaginate
            pageCount={data.total_pages}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={({ selected }) => setPage(selected + 1)}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
          />
        )}
      </main>
      <MovieModal
        movie={selectedMovie}
        isOpen={selectedMovie !== null}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}
