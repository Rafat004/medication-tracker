import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useSideEffects } from '@/hooks/useSideEffects';
import { useMedications } from '@/hooks/useMedications';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';

export default function ReportSideEffectScreen() {
  const router = useRouter();
  const { reportSideEffect, loading } = useSideEffects();
  const { medications, fetchMedications } = useMedications();

  const [symptom, setSymptom] = useState('');
  const [severity, setSeverity] = useState<'mild' | 'moderate' | 'severe'>('mild');
  const [notes, setNotes] = useState('');
  const [medicationId, setMedicationId] = useState('');

  useEffect(() => {
    fetchMedications();
  }, []);

  const severityOptions = [
    { label: 'Mild (Noticeable but doesn\'t disrupt daily life)', value: 'mild' },
    { label: 'Moderate (Disrupts daily activities)', value: 'moderate' },
    { label: 'Severe (Incapacitating, please seek medical help)', value: 'severe' },
  ];

  const medicationOptions = [
    { label: 'None / Unsure', value: '' },
    ...medications.map(m => ({ label: m.name, value: m.id }))
  ];

  const handleSubmit = async () => {
    if (!symptom.trim()) {
      Alert.alert('Error', 'Please describe the symptom you are experiencing.');
      return;
    }

    try {
      await reportSideEffect(
        symptom,
        severity,
        notes,
        medicationId || undefined
      );
      Alert.alert('Report Sent', 'Your side effect has been logged and shared with your caregiver.');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to submit report.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Report a Side Effect</Text>
      <Text style={styles.subtitle}>Log any symptoms you are experiencing. This will be shared with your caregiver.</Text>

      <View style={styles.form}>
        <Input
          label="What symptom are you feeling?"
          placeholder="e.g., Nausea, Dizziness, Headache"
          value={symptom}
          onChangeText={setSymptom}
        />

        <Text style={styles.label}>Severity</Text>
        <Select
          options={severityOptions}
          selectedValue={severity}
          onSelect={(val) => setSeverity(val as any)}
        />

        <Text style={styles.label}>Related Medication (Optional)</Text>
        <Select
          options={medicationOptions}
          selectedValue={medicationId}
          onSelect={setMedicationId}
        />

        <Input
          label="Additional Notes (Optional)"
          placeholder="Any other details..."
          value={notes}
          onChangeText={setNotes}
          multiline
          numberOfLines={4}
        />

        <Button
          title="Submit Report"
          onPress={handleSubmit}
          loading={loading}
          style={styles.submitBtn}
        />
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
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
    marginBottom: Layout.spacing.xs,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    marginBottom: Layout.spacing.xl,
  },
  form: {
    gap: Layout.spacing.md,
  },
  label: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.light.text,
    marginBottom: -Layout.spacing.sm, // compensate for Select internal padding if needed
  },
  submitBtn: {
    marginTop: Layout.spacing.lg,
  }
});
