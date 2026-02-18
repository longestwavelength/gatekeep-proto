import { Link } from 'expo-router';
import { Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/ui/ScreenContainer';

export function FeedScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Feed</Text>
      <Text style={styles.body}>Featured treks will appear here.</Text>
      <Link href="/trail/demo-id" style={styles.link}>
        Open sample trail detail
      </Link>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 16, color: '#4B5563', marginBottom: 16 },
  link: { color: '#2563EB', fontSize: 16 },
});
