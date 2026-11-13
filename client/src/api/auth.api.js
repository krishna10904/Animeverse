import { request, post } from './http';

export const register = (username, email, password) => post('/api/auth/register', { username, email, password });
export const login = (email, password) => post('/api/auth/login', { email, password });
export const me = () => request('/api/auth/me');
