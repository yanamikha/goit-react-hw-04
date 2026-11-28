export interface Image {
    id: string;
    urls: {
        small: string;
        regular: string;
        full: string;
    };
    alt_description: string | null;
}
export interface Image {
    id: string;
    urls: {
        small: string;
        regular: string;
        full: string;
    };
    alt_description: string | null;
}

export interface UnsplashResponse {
    total: number;
    total_pages: number;
    results: Image[];
}