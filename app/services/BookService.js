import axios from 'axios';

// Lee la URL base desde .env
const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
});

// Función para obtener los libros
export const getBooks = async () => {
  try {
    const response = await api.get('/books');
    return response.data;
  } catch (error) {
    console.error('Error fetching books:', error);
    throw error;
  }
};
