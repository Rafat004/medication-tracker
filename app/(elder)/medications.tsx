import React, { useEffect } from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Card } from '@/components/ui/Card';
import { useMedications } from '@/hooks/useMedications';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';
import { Typography } from '@/constants/typography';

export default function MedicationsScreen() {
  const router = useRouter();
  const { medications, fetchMedications, loading } = useMedications();

  useEffect(() => {
    fetchMedications();
  }, [fetchMedications]);

  return (
    <View style={styles.container}>
      <FlatList
        data={medications}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <EmptyState 
            icon="medical-outline"
            title="My Medications"
            description="You haven't added any medications yet."
          />
        }
        renderItem={({ item }) => (
          <Card style={styles.medCard}>
            <Text style={styles.medName}>{item.name}</Text>
            <Text style={styles.medDosage}>{item.dosage}</Text>
            <Text style={styles.medFreq}>{item.frequency}</Text>
          </Card>
        )}
      />
      <View style={styles.footer}>
        <Button 
          title="Add Medication" 
          onPress={() => router.push('/(elder)/add-medication')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  listContent: {
    padding: Layout.spacing.lg,
    flexGrow: 1,
  },
  medCard: {
    marginBottom: Layout.spacing.md,
  },
  medName: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
  },
  medDosage: {
    fontSize: Typography.sizes.md,
    color: Colors.light.text,
    marginTop: 4,
  },
  medFreq: {
    fontSize: Typography.sizes.sm,
    color: Colors.light.textMuted,
    marginTop: 2,
  },
  footer: {
    padding: Layout.spacing.xl,
    backgroundColor: Colors.light.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
  }
});
