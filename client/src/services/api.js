import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getUsers = () => api.get('/users');
export const addUser = (userData) => api.post('/users', userData);
export const sendUsersEmail = (email) => api.post('/send-users-email', { email });