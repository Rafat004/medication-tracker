import React from 'react';
import { Stack } from 'expo-router';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

export default function ElderDeepDiveLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.light.surface,
        },
        headerTintColor: Colors.light.primary,
        headerTitleStyle: {
          fontWeight: Typography.weights.bold as any,
        },
        headerBackTitle: 'Back',
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Elder Overview',
        }} 
      />
      <Stack.Screen 
        name="medications" 
        options={{ 
          title: 'Medications',
        }} 
      />
      <Stack.Screen 
        name="history" 
        options={{ 
          title: 'History',
        }} 
      />
      <Stack.Screen 
        name="adherence" 
        options={{ 
          title: 'Adherence',
        }} 
      />
      <Stack.Screen 
        name="side-effects" 
        options={{ 
          title: 'Side Effects',
        }} 
      />
    </Stack>
  );
}
