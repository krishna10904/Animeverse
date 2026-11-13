import { request, post } from './http';

export const getComments = (id) => request(`/api/anime/${id}/comments`);
export const postComment = (id, text) => post(`/api/anime/${id}/comments`, { text });
export const deleteComment = (id, cid) => request(`/api/anime/${id}/comments/${cid}`, { method: 'DELETE' });
