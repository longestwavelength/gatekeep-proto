import { Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/ui/ScreenContainer';

export function CreateScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Create</Text>
      <Text style={styles.body}>Trail creation form, map path, and image upload will be added here.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 16, color: '#4B5563' },
});
