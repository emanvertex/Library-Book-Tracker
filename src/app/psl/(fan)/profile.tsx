import { View, Text, StyleSheet } from 'react-native';

const FAN_NAME = 'Ali Hassan'; // apna naam yahan likho

export default function Profile() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <Text style={styles.label}>Fan name</Text>
      <Text style={styles.name}>{FAN_NAME}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f2f2' },
  heading: { fontSize: 24, fontWeight: 'bold', color: '#01411c', marginBottom: 12 },
  label: { fontSize: 14, color: '#555' },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 4 },
});
