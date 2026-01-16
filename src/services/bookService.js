import axios from 'axios';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

export const getBooks = async () => {
  const response = await api.get('/books');
  return response.data;
};
