import { useQuery } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

import SearchBar from './components/SearchBar/SearchBar';
import ImageGallery from './components/ImageGallery/ImageGallery';
import ImageModal from './components/ImageModal/ImageModal';
import Pagination from './components/ReactPaginate/ReactPaginate';

import { getImages } from './services/UnsplashService';
import type { Image } from './types/Image';

import './App.css';

function App() {
    const [query, setQuery] = useState<string>('king');
    const [page, setPage] = useState<number>(1);

    const [selectedImage, setSelectedImage] =
        useState<Image | null>(null);

  const { data, isLoading, isError, error, isSuccess } = useQuery({
    queryKey: ['images', query, page],
    queryFn: () => getImages(query, page),
    staleTime: 1000 * 60 * 5,
    enabled: Boolean(query),
  });

  useEffect(() => {
    if (isSuccess && data.results.length === 0) {
        toast.error('No images found. Please try another search.', {
            id: 'no-images',
            duration: 4000,
        });
    }
}, [isSuccess, data, query, page]);

    const images = data?.results ?? [];
    const totalPages = data?.total_pages ?? 0;

    const handleSearch = (newQuery: string): void => {
        setQuery(newQuery);
        setPage(1);
    };

    const openModal = (image: Image): void => {
        setSelectedImage(image);
    };

    const closeModal = (): void => {
        setSelectedImage(null);
    };

    return (
        <div>
            <SearchBar onSearch={handleSearch} />

            {isLoading && <p>Loading...</p>}

            {isError && <p>{error.message}</p>}

            {images.length > 0 && (
                <ImageGallery
                    images={images}
                    onImageClick={openModal}
                />
            )}

            {totalPages > 1 && (
                <Pagination
                    totalPages={totalPages}
                    page={page}
                    setPage={setPage}
                />
            )}

            <ImageModal
                image={selectedImage}
                isOpen={selectedImage !== null}
                onClose={closeModal}
            />
        </div>
    );
}

export default App;