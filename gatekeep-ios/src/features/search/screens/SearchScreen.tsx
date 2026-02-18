import { Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/ui/ScreenContainer';

export function SearchScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.body}>Debounced trail search UI goes here.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 16, color: '#4B5563' },
});
