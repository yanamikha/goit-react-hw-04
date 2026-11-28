import toast, { Toaster } from 'react-hot-toast';
import type { FormEvent } from 'react';

interface SearchBarProps {
    onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
    const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);
        const query = String(formData.get('query') ?? '').trim();

        if (!query) {
            toast.error('Please input desired photo key');
            return;
        }

        onSearch(query);
    };

    return (
        <header>
            <form onSubmit={handleSubmit}>
                <input
                    name="query"
                    type="text"
                    autoComplete="off"
                    autoFocus
                    placeholder="Search images and photos"
                />
                <button type="submit">Search</button>
            </form>
            <Toaster />
        </header>
    );
}