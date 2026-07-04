import React, { useState } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';
import { useAuth } from '@/hooks/useAuth';

export default function SignupScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState('');
  
  const router = useRouter();
  const { signUp, loading, error } = useAuth();

  const handleSignup = async () => {
    setLocalError('');
    if (password !== confirmPassword) {
      setLocalError("Passwords don't match");
      return;
    }
    
    try {
      const result = await signUp(email, password);
      
      if (!result?.session) {
        alert('Please check your email to verify your account before continuing.');
        router.replace('/(auth)/login');
        return;
      }
      
      // If auto-login is enabled and session exists
      router.replace('/(auth)/role-select');
    } catch (e: any) {
      setLocalError(e.message || 'Failed to sign up');
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join us to start tracking</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Email"
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            leftIcon="mail-outline"
          />
          <Input
            label="Password"
            placeholder="Create a password"
            value={password}
            onChangeText={setPassword}
            isPassword
            leftIcon="lock-closed-outline"
          />
          <Input
            label="Confirm Password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            isPassword
            leftIcon="lock-closed-outline"
          />
          
          {!!(error || localError) && (
            <Text style={styles.errorText}>{localError || error}</Text>
          )}

          <Button
            title="Sign Up"
            onPress={handleSignup}
            isLoading={loading}
            style={styles.signupButton}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <Button
            title="Sign In"
            variant="ghost"
            onPress={() => router.replace('/(auth)/login')}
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
    justifyContent: 'center',
  },
  header: {
    marginBottom: Layout.spacing.xxl,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.primary,
    marginBottom: Layout.spacing.xs,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.light.textMuted,
  },
  form: {
    gap: Layout.spacing.md,
  },
  signupButton: {
    marginTop: Layout.spacing.md,
  },
  errorText: {
    color: Colors.light.danger,
    textAlign: 'center',
    marginTop: Layout.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Layout.spacing.xxl,
  },
  footerText: {
    color: Colors.light.textMuted,
  },
});
