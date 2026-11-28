import type { Image } from '../../types/Image';
import css from './ImageCard.module.css';

interface ImageCardProps {
    image: Image;
    onClick: () => void;
}

export default function ImageCard({
    image,
    onClick
}: ImageCardProps) {
    return (
        <button
            type="button"
            className={css.card}
            onClick={onClick}
        >
            <img
                className={css.image}
                src={image.urls.small}
                alt={image.alt_description || 'Photo'}
                loading="lazy"
            />

            <span className={css.title}>
                {image.alt_description || 'Photo'}
            </span>
        </button>
    );
}