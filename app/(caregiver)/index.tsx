import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuthContext } from '@/context/AuthContext';
import { ElderCard } from '@/components/caregiver/ElderCard';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';
import { useCaregiver } from '@/hooks/useCaregiver';
import { useRouter } from 'expo-router';

export default function CaregiverDashboard() {
  const { profile } = useAuthContext();
  const { elders, fetchConnectedElders, loading } = useCaregiver();
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  useEffect(() => {
    fetchConnectedElders();
  }, [fetchConnectedElders]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchConnectedElders();
    setRefreshing(false);
  };

  const handleElderPress = (id: string) => {
    router.push(`/(caregiver)/elder/${id}`);
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {profile?.first_name || 'Caregiver'}</Text>
        <Text style={styles.subtitle}>Here is the status of your connected elders.</Text>
      </View>

      <View style={styles.listContainer}>
        {elders.map((elder) => (
          <ElderCard
            key={elder.id}
            connection={elder}
            onPress={handleElderPress}
          />
        ))}
        {elders.length === 0 && !loading && (
          <Text style={styles.emptyText}>You haven't connected with any elders yet.</Text>
        )}
      </View>

      <Button
        title="Connect New Elder"
        icon={<Ionicons name="add" size={20} color={Colors.light.surface} />}
        onPress={() => router.push('/(caregiver)/connect')}
        style={styles.addButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.light.background,
    padding: Layout.spacing.lg,
  },
  header: {
    marginBottom: Layout.spacing.xl,
  },
  greeting: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    marginTop: Layout.spacing.xs,
  },
  listContainer: {
    gap: Layout.spacing.md,
    marginBottom: Layout.spacing.xxl,
  },
  addButton: {
    marginTop: 'auto',
  },
  emptyText: {
    color: Colors.light.textMuted,
    textAlign: 'center',
    fontStyle: 'italic',
  }
});
