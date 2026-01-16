// BookListScreen.tsx
import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { getBooks } from '../services/BookService'; // ajusta ruta si hace falta

export default function BookListScreen() {
  const [books, setBooks] = useState([]);
  const [error, setError] = useState(null);

  const fetchBooks = async () => {
    setError(null);
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (e) {
      setError('Error cargando libros');
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  return (
    <View style={styles.container}>
      <Button title="Refrescar" onPress={fetchBooks} />
      {error && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={books}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.author} · {item.publishedYear}</Text>
            <Text>Rating: {item.averageRating ?? 'Sin reseñas'}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 40 },
  card: { padding: 15, marginVertical: 8, borderWidth: 1, borderRadius: 8 },
  title: { fontWeight: 'bold', fontSize: 16 },
  error: { color: 'red', marginVertical: 10 },
});