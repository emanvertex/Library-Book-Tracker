import { StyleSheet, Text, View } from 'react-native';
import { useBooks } from '../../../context/BooksContext';
import { daysLeft } from '../../../utils/dates';

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[styles.box, { borderTopColor: color }]}>
      <Text style={[styles.value, { color }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function Summary() {
  const { books, loaded } = useBooks();

  if (!loaded) {
    return (
      <View style={styles.center}>
        <Text style={styles.msg}>Books are not loaded yet.</Text>
      </View>
    );
  }

  const borrowed = books.filter((b) => !b.returned);
  const overdue = borrowed.filter((b) => daysLeft(b.dueAt) < 0).length;
  const soon = borrowed.filter((b) => {
    const n = daysLeft(b.dueAt);
    return n >= 0 && n <= 2;
  }).length;
  const returned = books.length - borrowed.length;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your library summary</Text>
      {books.length === 0 ? (
        <Text style={styles.msg}>No books added yet.</Text>
      ) : (
        <View style={styles.grid}>
          <Stat label="Total books" value={books.length} color="#1d4e89" />
          <Stat label="Borrowed now" value={borrowed.length} color="#27ae60" />
          <Stat label="Due in 2 days" value={soon} color="#e67e22" />
          <Stat label="Overdue" value={overdue} color="#c0392b" />
          <Stat label="Returned" value={returned} color="#7f8c8d" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f2f2' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 22, fontWeight: 'bold', color: '#1d4e89', marginBottom: 14 },
  msg: { fontSize: 16, color: '#555' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  box: {
    width: '47%', backgroundColor: '#fff', padding: 16, borderRadius: 10,
    borderTopWidth: 5, alignItems: 'center',
  },
  value: { fontSize: 32, fontWeight: 'bold' },
  label: { fontSize: 14, color: '#555', marginTop: 4 },
});
