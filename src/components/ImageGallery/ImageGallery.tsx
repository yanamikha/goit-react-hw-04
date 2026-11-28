import ImageCard from '../ImageCard/ImageCard';
import type { Image } from '../../types/Image';
import css from './ImageGallery.module.css';

interface ImageGalleryProps {
    images: Image[];
    onImageClick: (image: Image) => void;
}

export default function ImageGallery({
    images,
    onImageClick
}: ImageGalleryProps) {
    return (
        <ul className={css.gallery}>
            {images.map(element => (
                <li
                    key={element.id}
                    className={css.item}
                >
                    <ImageCard
                        image={element}
                        onClick={() => onImageClick(element)}
                    />
                </li>
            ))}
        </ul>
    );
}