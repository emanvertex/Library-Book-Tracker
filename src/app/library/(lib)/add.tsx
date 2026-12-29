import { useState } from 'react';
import {
  ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View,
} from 'react-native';
import { router } from 'expo-router';
import { useBooks } from '../../../context/BooksContext';
import { addDays, formatDate, startOfDay } from '../../../utils/dates';

const LOAN_OPTIONS = [7, 14, 21, 30];

export default function AddBook() {
  const { addBook, loaded } = useBooks();
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [days, setDays] = useState(14);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const dueDate = addDays(startOfDay(Date.now()), days);

  async function save() {
    if (!title.trim()) {
      setError('Please enter the book title.');
      return;
    }
    if (!loaded) {
      setError('Your saved books are not loaded yet. Go to My Books and tap "Try again".');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await addBook(title.trim(), author.trim(), days);
      setTitle('');
      setAuthor('');
      setDays(14);
      router.navigate('/library' as any);
    } catch (e) {
      setError('Could not add the book. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 16 }}>
      <Text style={styles.label}>Book title *</Text>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="e.g. Database System Concepts"
      />

      <Text style={styles.label}>Author</Text>
      <TextInput
        style={styles.input}
        value={author}
        onChangeText={setAuthor}
        placeholder="e.g. Silberschatz"
      />

      <Text style={styles.label}>Return the book in</Text>
      <View style={styles.row}>
        {LOAN_OPTIONS.map((d) => (
          <TouchableOpacity
            key={d}
            style={[styles.chip, days === d && styles.chipActive]}
            onPress={() => setDays(d)}
          >
            <Text style={[styles.chipText, days === d && { color: '#fff' }]}>{d} days</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={styles.due}>Due date: {formatDate(dueDate)}</Text>
      <Text style={styles.hint}>
        You will get a reminder notification one day before the due date at 9:00 AM.
      </Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.button} onPress={save} disabled={saving}>
        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save Book'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  label: { fontSize: 15, fontWeight: '600', marginTop: 14, marginBottom: 4 },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc',
    borderRadius: 8, padding: 10, fontSize: 16,
  },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  chip: {
    paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20,
    borderWidth: 1, borderColor: '#1d4e89', backgroundColor: '#fff',
  },
  chipActive: { backgroundColor: '#1d4e89' },
  chipText: { color: '#1d4e89', fontWeight: 'bold' },
  due: { fontSize: 16, marginTop: 14, fontWeight: '600' },
  hint: { fontSize: 13, color: '#777', marginTop: 4 },
  error: { color: '#c0392b', marginTop: 14 },
  button: {
    backgroundColor: '#1d4e89', padding: 14, borderRadius: 8,
    alignItems: 'center', marginTop: 22,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
