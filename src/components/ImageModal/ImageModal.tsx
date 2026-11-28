import Modal from 'react-modal';
import type { Image } from '../../types/Image';
import css from './ImageModal.module.css';

Modal.setAppElement('#root');

interface ImageModalProps {
    image: Image | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ImageModal({
    image,
    isOpen,
    onClose
}: ImageModalProps) {
    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            className={css.modal}
            overlayClassName={css.overlay}
            contentLabel="Image preview"
            shouldCloseOnEsc={true}
            shouldCloseOnOverlayClick={true}
        >
            {image && (
                <img
                    className={css.image}
                    src={image.urls.regular}
                    alt={image.alt_description || 'Photo'}
                />
            )}
        </Modal>
    );
}