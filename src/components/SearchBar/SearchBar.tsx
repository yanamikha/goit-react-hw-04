import toast from 'react-hot-toast';
import css from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleSubmit = (formData: FormData): void => {
    const query = String(formData.get('query') ?? '').trim();
    if (!query) {
      toast.error('Please enter a movie title.');
      return;
    }
    onSubmit(query);
  };

  return (
    <header className={css.header}>
      <form className={css.form} action={handleSubmit}>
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
