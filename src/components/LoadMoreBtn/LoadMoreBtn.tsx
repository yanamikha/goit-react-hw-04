interface LoadMoreBtnProps {
    onLoadMore: () => void;
}

export default function LoadMoreBtn({ onLoadMore }: LoadMoreBtnProps) {
    return (
        <button type="button" onClick={onLoadMore}>
            Load More
        </button>
    );
}