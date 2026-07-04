import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { AuthProvider, useAuthContext } from '@/context/AuthContext';
import { AccessibilityProvider } from '@/context/AccessibilityContext';
import { NetworkProvider } from '@/context/NetworkContext';
import { NotificationService } from '@/services/notifications';

function RootLayoutNav() {
  const { session, profile, isLoading } = useAuthContext();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    // Request notification permissions
    NotificationService.requestPermissions();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session) {
      if (!inAuthGroup) {
        router.replace('/(auth)/welcome');
      }
    } else {
      if (!profile) {
        if (segments[1] !== 'role-select') {
          router.replace('/(auth)/role-select');
        }
      } else {
        if (profile.role === 'elder' && segments[0] !== '(elder)') {
          router.replace('/(elder)/');
        } else if (profile.role === 'caregiver' && segments[0] !== '(caregiver)') {
          router.replace('/(caregiver)/');
        }
      }
    }
  }, [session, profile, isLoading, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(elder)" options={{ headerShown: false }} />
      <Stack.Screen name="(caregiver)" options={{ headerShown: false }} />
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <NetworkProvider>
      <AccessibilityProvider>
        <AuthProvider>
          <RootLayoutNav />
        </AuthProvider>
      </AccessibilityProvider>
    </NetworkProvider>
  );
}
