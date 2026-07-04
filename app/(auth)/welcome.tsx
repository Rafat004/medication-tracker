import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        {/* Placeholder for actual logo */}
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>SMT</Text>
        </View>
        <Text style={styles.title}>Smart Medication Tracker</Text>
        <Text style={styles.subtitle}>
          Peace of mind for you and your loved ones.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <Button
          title="Sign In"
          onPress={() => router.push('/(auth)/login')}
          style={styles.button}
        />
        <Button
          title="Create Account"
          variant="outline"
          onPress={() => router.push('/(auth)/signup')}
          style={styles.button}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    justifyContent: 'space-between',
    padding: Layout.spacing.xl,
  },
  headerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: Colors.light.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Layout.spacing.lg,
  },
  logoText: {
    color: Colors.light.surface,
    fontSize: 32,
    fontWeight: 'bold',
  },
  title: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
    textAlign: 'center',
    marginBottom: Layout.spacing.sm,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: Layout.spacing.md,
    marginBottom: Layout.spacing.xxl,
  },
  button: {
    width: '100%',
  },
});
