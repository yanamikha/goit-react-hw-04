import type { FormEvent } from 'react';
import css from './SearchBar.module.css';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = String(formData.get('query') ?? '').trim();
    if (query) onSearch(query);
  };

  return (
    <header className={css.header}>
      <form className={css.form} onSubmit={handleSubmit}>
        <input
          className={css.input}
          name="query"
          type="search"
          autoComplete="off"
          placeholder="Search movies"
          aria-label="Search movies"
        />
        <button className={css.button} type="submit">
          Search
        </button>
      </form>
    </header>
  );
}
