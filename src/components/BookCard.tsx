import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Book } from '../context/BooksContext';
import { formatDate, statusColor, statusText } from '../utils/dates';

type Props = { book: Book; onPress: () => void };

export default function BookCard({ book, onPress }: Props) {
  const color = statusColor(book.dueAt, book.returned);
  return (
    <TouchableOpacity style={[styles.card, { borderLeftColor: color }]} onPress={onPress}>
      <Text style={styles.title}>{book.title}</Text>
      {book.author ? <Text style={styles.author}>by {book.author}</Text> : null}
      <View style={styles.row}>
        <Text style={styles.due}>Due: {formatDate(book.dueAt)}</Text>
        <Text style={[styles.status, { color }]}>{statusText(book.dueAt, book.returned)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderLeftWidth: 6,
  },
  title: { fontSize: 18, fontWeight: 'bold' },
  author: { fontSize: 14, color: '#555', marginTop: 2 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  due: { fontSize: 13, color: '#555' },
  status: { fontSize: 14, fontWeight: 'bold' },
});
