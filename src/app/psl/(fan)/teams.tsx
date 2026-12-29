import { View, Text, StyleSheet } from 'react-native';

const teams = [
  'Lahore Qalandars',
  'Karachi Kings',
  'Islamabad United',
  'Peshawar Zalmi',
  'Quetta Gladiators',
  'Multan Sultans',
];

export default function Teams() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Teams</Text>
      {teams.map((t) => (
        <View key={t} style={styles.card}>
          <Text style={styles.name}>{t}</Text>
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
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  name: { fontSize: 17 },
});
