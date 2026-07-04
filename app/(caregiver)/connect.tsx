import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, Alert, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';
import { Typography } from '@/constants/typography';
import { useCaregiver } from '@/hooks/useCaregiver';

export default function ConnectElderScreen() {
  const router = useRouter();
  const { connectWithElder, loading } = useCaregiver();
  const [elderId, setElderId] = useState('');

  const handleConnect = async () => {
    if (!elderId.trim()) {
      Alert.alert('Error', 'Please enter a valid Elder ID.');
      return;
    }

    try {
      await connectWithElder(elderId.trim());
      Alert.alert('Success', 'Successfully connected to Elder!');
      router.back();
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to connect.');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Connect with an Elder</Text>
        <Text style={styles.description}>
          Ask the elder to go to their Profile tab and copy their Unique Connection ID. Paste it below to monitor their schedule.
        </Text>

        <Input
          label="Elder ID"
          placeholder="e.g., 123e4567-e89b-12d3-a456-426614174000"
          value={elderId}
          onChangeText={setElderId}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Button
          title="Connect"
          onPress={handleConnect}
          isLoading={loading}
          style={styles.connectButton}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  content: {
    padding: Layout.spacing.xl,
    gap: Layout.spacing.lg,
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  description: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    lineHeight: 22,
  },
  connectButton: {
    marginTop: Layout.spacing.md,
  },
});
