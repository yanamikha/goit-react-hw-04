import type { Image } from './Image';
export interface UnsplashResponse {
    total: number;
    total_pages: number;
    results: Image[];
}