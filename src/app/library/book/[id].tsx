import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useBooks } from '../../../context/BooksContext';
import { formatDate, statusColor, statusText } from '../../../utils/dates';

export default function BookDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { books, deleteBook, markReturned } = useBooks();
  const [confirming, setConfirming] = useState(false);

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <View style={styles.center}>
        <Text style={styles.msg}>This book was not found.</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const color = statusColor(book.dueAt, book.returned);

  async function handleDelete() {
    await deleteBook(book!.id);
    router.back();
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      <Text style={styles.title}>{book.title}</Text>
      {book.author ? <Text style={styles.author}>by {book.author}</Text> : null}

      <Text style={[styles.status, { color }]}>{statusText(book.dueAt, book.returned)}</Text>

      <Text style={styles.label}>Issued on</Text>
      <Text style={styles.value}>{formatDate(book.issuedAt)}</Text>
      <Text style={styles.label}>Due date</Text>
      <Text style={styles.value}>{formatDate(book.dueAt)}</Text>
      <Text style={styles.label}>Reminder</Text>
      <Text style={styles.value}>
        {book.reminderAt
          ? `${formatDate(book.reminderAt)}, 9:00 AM`
          : 'No reminder set'}
      </Text>

      {!book.returned && (
        <TouchableOpacity style={styles.button} onPress={() => markReturned(book.id)}>
          <Text style={styles.buttonText}>Mark as Returned</Text>
        </TouchableOpacity>
      )}

      {!confirming ? (
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={() => setConfirming(true)}
        >
          <Text style={styles.buttonText}>Delete Book</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmText}>Delete this book permanently?</Text>
          <View style={styles.confirmRow}>
            <TouchableOpacity
              style={[styles.button, styles.deleteButton, { flex: 1 }]}
              onPress={handleDelete}
            >
              <Text style={styles.buttonText}>Yes, delete</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton, { flex: 1 }]}
              onPress={() => setConfirming(false)}
            >
              <Text style={[styles.buttonText, { color: '#1d4e89' }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  msg: { fontSize: 18, marginBottom: 14 },
  title: { fontSize: 26, fontWeight: 'bold' },
  author: { fontSize: 16, color: '#555', marginTop: 2 },
  status: { fontSize: 20, fontWeight: 'bold', marginVertical: 14 },
  label: { fontSize: 13, color: '#777', marginTop: 12 },
  value: { fontSize: 17, color: '#222' },
  button: {
    backgroundColor: '#1d4e89', padding: 14, borderRadius: 8,
    alignItems: 'center', marginTop: 20,
  },
  deleteButton: { backgroundColor: '#c0392b' },
  cancelButton: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#1d4e89' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  confirmBox: { marginTop: 20, padding: 12, backgroundColor: '#fdecea', borderRadius: 8 },
  confirmText: { color: '#c0392b', fontWeight: '600', textAlign: 'center' },
  confirmRow: { flexDirection: 'row', gap: 10 },
});
