import React from 'react';
import { View, StyleSheet, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { useAuthContext } from '@/context/AuthContext';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';
import { Typography } from '@/constants/typography';

export default function ProfileScreen() {
  const { user, profile, signOut } = useAuthContext();
  const router = useRouter();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.infoSection}>
        <Text style={styles.name}>{profile?.first_name} {profile?.last_name}</Text>
        <Text style={styles.role}>Role: {profile?.role}</Text>
        
        <View style={styles.idContainer}>
          <Text style={styles.idLabel}>Your Unique Connection ID:</Text>
          <Text selectable={true} style={styles.idValue}>{user?.id}</Text>
          <Text style={styles.copyHint}>(Long press to copy)</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <Button 
          title="Reported Side Effects" 
          onPress={() => router.push('/(elder)/side-effects')}
          style={styles.actionBtn}
        />
        <Button 
          title="Sign Out" 
          variant="danger"
          onPress={signOut}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: Layout.spacing.xl,
    backgroundColor: Colors.light.background,
    justifyContent: 'space-between',
  },
  infoSection: {
    marginTop: Layout.spacing.xl,
  },
  name: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  role: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    textTransform: 'capitalize',
    marginTop: Layout.spacing.xs,
    marginBottom: Layout.spacing.xxl,
  },
  idContainer: {
    backgroundColor: Colors.light.surface,
    padding: Layout.spacing.lg,
    borderRadius: Layout.borderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  idLabel: {
    fontSize: Typography.sizes.sm,
    color: Colors.light.textMuted,
    marginBottom: Layout.spacing.xs,
  },
  idValue: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
  },
  copyHint: {
    fontSize: Typography.sizes.xs,
    color: Colors.light.textMuted,
    marginTop: 4,
  },
  actionsContainer: {
    marginTop: Layout.spacing.xxl,
    gap: Layout.spacing.md,
  },
  actionBtn: {
    backgroundColor: Colors.light.secondary,
  }
});
