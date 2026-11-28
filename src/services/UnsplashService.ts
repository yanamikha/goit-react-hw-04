import axios from 'axios';
import type { UnsplashResponse } from '../types/UnsplashResponse';

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

const api = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${ACCESS_KEY}`,
    'Accept-Version': 'v1'
  },
  params: {
    per_page: 20,
    orientation: 'landscape'
  }
});

export const getImages = async (
    query: string,
    page: number = 1
): Promise<UnsplashResponse> => {
    const response = await api.get<UnsplashResponse>(
        '/search/photos',
        {
            params: {
                query,
                page
            }
        }
    );

    return response.data;
};