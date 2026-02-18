import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function TrailDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trail Detail</Text>
      <Text style={styles.subtitle}>Trail ID: {id}</Text>
      <Text style={styles.body}>Placeholder screen for full trail detail implementation.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 12 },
  body: { fontSize: 14, color: '#4B5563' },
});
