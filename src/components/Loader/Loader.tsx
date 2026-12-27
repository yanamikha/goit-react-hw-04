import css from './Loader.module.css';

export default function Loader() {
  return (
    <div className={css.container} role="status" aria-label="Loading movies">
      <span className={css.spinner} />
    </div>
  );
}
