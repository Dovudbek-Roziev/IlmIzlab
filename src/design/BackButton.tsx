import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from './tokens';

export function BackButton({ fallback = '/profile', disabled = false }: {
  fallback?: '/profile' | '/subjects';
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Orqaga qaytish"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={() => router.canGoBack() ? router.back() : router.replace(fallback)}
      style={({ pressed }) => [styles.button, { opacity: disabled || pressed ? 0.65 : 1 }]}
    >
      <Ionicons name="arrow-back" size={20} color={colors.primary} />
      <Text style={styles.label}>Orqaga</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center',
    minHeight: 48, paddingHorizontal: 14, paddingVertical: 8, gap: 8,
    borderRadius: 14, backgroundColor: colors.surface,
  },
  label: { color: colors.primary, fontSize: 16, fontWeight: '600' },
});
