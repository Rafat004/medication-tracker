import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';
import { useMedications } from '@/hooks/useMedications';

export default function AddMedicationScreen() {
  const router = useRouter();
  const { addMedication, loading } = useMedications();

  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [frequency, setFrequency] = useState('Daily');
  const [instructions, setInstructions] = useState('');
  const [time, setTime] = useState('08:00'); // Simplified single time for MVP

  const handleSave = async () => {
    if (!name || !dosage || !time) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }

    try {
      await addMedication(name, dosage, frequency, instructions, [time]);
      router.back();
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to add medication.');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.form}>
          <Input
            label="Medication Name *"
            placeholder="e.g. Lisinopril"
            value={name}
            onChangeText={setName}
          />
          <Input
            label="Dosage *"
            placeholder="e.g. 10mg or 1 pill"
            value={dosage}
            onChangeText={setDosage}
          />
          <Select
            label="Frequency"
            value={frequency}
            onPress={() => {
              Alert.alert('Frequency', 'Only Daily is supported in this MVP.');
            }}
          />
          <Input
            label="Time (HH:mm 24h format) *"
            placeholder="08:00"
            value={time}
            onChangeText={setTime}
            keyboardType="numbers-and-punctuation"
          />
          <Input
            label="Instructions (Optional)"
            placeholder="e.g. Take with food"
            value={instructions}
            onChangeText={setInstructions}
          />

          <Button
            title="Save Medication"
            onPress={handleSave}
            isLoading={loading}
            style={styles.saveButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
    padding: Layout.spacing.xl,
  },
  form: {
    gap: Layout.spacing.md,
  },
  saveButton: {
    marginTop: Layout.spacing.lg,
  },
});
