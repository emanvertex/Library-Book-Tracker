import { StyleSheet, Text, View } from 'react-native';

type Props = { subject: string; time: string; room?: string };

export default function ClassCard({ subject, time, room }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.subject}>{subject}</Text>
      <Text>Time: {time}</Text>
      <Text>{room ? room : 'Room not set'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 8 },
  subject: { fontSize: 18, fontWeight: 'bold' },
});