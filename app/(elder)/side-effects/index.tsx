import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useSideEffects, SideEffect } from '@/hooks/useSideEffects';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';

export default function ElderSideEffectsList() {
  const router = useRouter();
  const { sideEffects, fetchSideEffects, loading } = useSideEffects();

  useEffect(() => {
    fetchSideEffects();
  }, []);

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case 'mild': return <Badge label="Mild" variant="warning" />;
      case 'moderate': return <Badge label="Moderate" variant="danger" />;
      case 'severe': return <Badge label="Severe" variant="danger" />;
      default: return null;
    }
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchSideEffects} />}
    >
      <View style={styles.header}>
        <Text style={styles.title}>My Side Effects</Text>
        <Text style={styles.subtitle}>A history of the symptoms you have logged.</Text>
      </View>

      <Button
        title="Report New Side Effect"
        onPress={() => router.push('/(elder)/side-effects/add')}
        style={styles.addButton}
      />

      <View style={styles.list}>
        {sideEffects.map(effect => (
          <Card key={effect.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.symptom}>{effect.symptom}</Text>
              {getSeverityBadge(effect.severity)}
            </View>
            {effect.medication?.name && (
              <Text style={styles.medication}>Suspected med: {effect.medication.name}</Text>
            )}
            {effect.notes && (
              <Text style={styles.notes}>{effect.notes}</Text>
            )}
            <Text style={styles.date}>
              {new Date(effect.reported_at).toLocaleDateString()} at {new Date(effect.reported_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </Card>
        ))}
        
        {sideEffects.length === 0 && !loading && (
          <Text style={styles.emptyText}>You haven't reported any side effects.</Text>
        )}
      </View>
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
    marginBottom: Layout.spacing.lg,
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    marginTop: Layout.spacing.xs,
  },
  addButton: {
    marginBottom: Layout.spacing.xl,
  },
  list: {
    gap: Layout.spacing.md,
  },
  card: {
    padding: Layout.spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Layout.spacing.xs,
  },
  symptom: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  medication: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.light.primary,
    marginBottom: Layout.spacing.xs,
  },
  notes: {
    fontSize: Typography.sizes.sm,
    color: Colors.light.text,
    marginBottom: Layout.spacing.sm,
  },
  date: {
    fontSize: Typography.sizes.xs,
    color: Colors.light.textMuted,
    marginTop: Layout.spacing.xs,
  },
  emptyText: {
    textAlign: 'center',
    fontStyle: 'italic',
    color: Colors.light.textMuted,
    marginTop: Layout.spacing.xl,
  }
});
