import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';
import { useAuth } from '@/hooks/useAuth';
import { useAuthContext } from '@/context/AuthContext';

export default function RoleSelectScreen() {
  const [role, setLocalRole] = useState<'elder' | 'caregiver' | null>(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const router = useRouter();
  const { setRole, loading, error } = useAuth();
  const { user } = useAuthContext();

  const handleContinue = async () => {
    if (!user || !role || !firstName || !lastName) return;
    
    try {
      await setRole(user.id, role, firstName, lastName);
      // The _layout guard will automatically pick up the new profile
      // and redirect to the appropriate dashboard!
    } catch (e) {
      // Error handled by hook
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Complete Your Profile</Text>
        <Text style={styles.subtitle}>How will you be using this app?</Text>
      </View>

      <View style={styles.roleContainer}>
        <Card style={[styles.roleCard, role === 'elder' && styles.selectedCard]}>
          <Button
            title="I am taking medications"
            variant={role === 'elder' ? 'primary' : 'outline'}
            onPress={() => setLocalRole('elder')}
            style={styles.roleButton}
          />
          <Text style={styles.roleDescription}>
            Track your own schedule, get reminders, and connect with your family.
          </Text>
        </Card>

        <Card style={[styles.roleCard, role === 'caregiver' && styles.selectedCard]}>
          <Button
            title="I am a caregiver"
            variant={role === 'caregiver' ? 'primary' : 'outline'}
            onPress={() => setLocalRole('caregiver')}
            style={styles.roleButton}
          />
          <Text style={styles.roleDescription}>
            Help manage and monitor medications for your loved ones.
          </Text>
        </Card>
      </View>

      {role && (
        <View style={styles.form}>
          <Input
            label="First Name"
            placeholder="Enter your first name"
            value={firstName}
            onChangeText={setFirstName}
          />
          <Input
            label="Last Name"
            placeholder="Enter your last name"
            value={lastName}
            onChangeText={setLastName}
          />
          
          {!!error && <Text style={styles.errorText}>{error}</Text>}

          <Button
            title="Complete Setup"
            onPress={handleContinue}
            isLoading={loading}
            disabled={!firstName || !lastName}
            style={styles.continueButton}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.light.background,
    padding: Layout.spacing.xl,
    paddingTop: Layout.spacing.xxl,
  },
  header: {
    marginBottom: Layout.spacing.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.light.primary,
    marginBottom: Layout.spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textMuted,
  },
  roleContainer: {
    gap: Layout.spacing.md,
    marginBottom: Layout.spacing.xl,
  },
  roleCard: {
    padding: Layout.spacing.lg,
  },
  selectedCard: {
    borderColor: Colors.light.primary,
    borderWidth: 2,
  },
  roleButton: {
    marginBottom: Layout.spacing.sm,
  },
  roleDescription: {
    color: Colors.light.textMuted,
    fontSize: Typography.sizes.sm,
    textAlign: 'center',
  },
  form: {
    gap: Layout.spacing.md,
  },
  continueButton: {
    marginTop: Layout.spacing.lg,
  },
  errorText: {
    color: Colors.light.danger,
    textAlign: 'center',
  },
});
