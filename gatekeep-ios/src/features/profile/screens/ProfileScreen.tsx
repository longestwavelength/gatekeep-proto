import { Text, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/ui/ScreenContainer';

export function ProfileScreen() {
  return (
    <ScreenContainer>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.body}>Created, saved, and completed trails tabs will go here.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  body: { fontSize: 16, color: '#4B5563' },
});
