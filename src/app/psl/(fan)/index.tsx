import { View, Text, StyleSheet } from 'react-native';

const matches = [
  { id: '1', teams: 'Lahore vs Karachi', date: '14 March 2027', stadium: 'Gaddafi Stadium, Lahore' },
  { id: '2', teams: 'Islamabad vs Peshawar', date: '16 March 2027', stadium: 'Rawalpindi Cricket Stadium' },
  { id: '3', teams: 'Multan vs Quetta', date: '18 March 2027', stadium: 'Multan Cricket Stadium' },
];

export default function Matches() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Matches</Text>
      {matches.map((m) => (
        <View key={m.id} style={styles.card}>
          <Text style={styles.teams}>{m.teams}</Text>
          <Text style={styles.info}>{m.date}</Text>
          <Text style={styles.info}>{m.stadium}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f2f2' },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#01411c', marginBottom: 12 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  teams: { fontSize: 18, fontWeight: 'bold', marginBottom: 4 },
  info: { fontSize: 14, color: '#555' },
});
