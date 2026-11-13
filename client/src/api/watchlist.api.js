import { request } from './http';

export const getWatchlist = () => request('/api/watchlist');
export const addWatch = (id) => request(`/api/watchlist/${id}`, { method: 'POST' });
export const removeWatch = (id) => request(`/api/watchlist/${id}`, { method: 'DELETE' });
