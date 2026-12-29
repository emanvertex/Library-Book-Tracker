import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { useBooks } from '../../../context/BooksContext';
import BookCard from '../../../components/BookCard';

export default function MyBooks() {
  const { books, loading, loaded, error, reload } = useBooks();

  // 1. loading
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#1d4e89" />
        <Text style={styles.msg}>Loading your books...</Text>
      </View>
    );
  }

  // 2. reading failed
  if (!loaded) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error || 'Something went wrong.'}</Text>
        <TouchableOpacity style={styles.button} onPress={reload}>
          <Text style={styles.buttonText}>Try again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // returned books go to the bottom, others sorted by due date
  const sorted = [...books].sort((a, b) =>
    a.returned === b.returned ? a.dueAt - b.dueAt : a.returned ? 1 : -1
  );

  return (
    <View style={styles.container}>
      {error ? <Text style={styles.banner}>{error}</Text> : null}
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard book={item} onPress={() => router.push(`/library/book/${item.id}` as any)} />
        )}
        // 3. empty list
        ListEmptyComponent={
          <View style={styles.center}>
            <Text style={styles.msg}>No books added yet.</Text>
            <Text style={styles.hint}>Open the "Add Book" tab to add your first book.</Text>
          </View>
        }
        contentContainerStyle={{ flexGrow: 1 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f2f2' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  msg: { fontSize: 18, color: '#444', marginTop: 10 },
  hint: { fontSize: 14, color: '#777', marginTop: 6, textAlign: 'center' },
  error: { fontSize: 16, color: '#c0392b', textAlign: 'center', marginBottom: 14 },
  banner: {
    backgroundColor: '#fdecea', color: '#c0392b', padding: 10,
    borderRadius: 8, marginBottom: 10, textAlign: 'center',
  },
  button: { backgroundColor: '#1d4e89', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
