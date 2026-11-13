import { request } from './http';

export const getLatest = () => request('/api/anime/latest');
export const getTop = () => request('/api/anime/top');
export const searchAnime = (q) => request(`/api/anime/search?q=${encodeURIComponent(q)}`);
export const getAnime = (id) => request(`/api/anime/${id}`);
export const getTrending = () => request('/api/anime/trending/now');
