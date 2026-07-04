import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

export default function CaregiverLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.light.surface,
        },
        headerTintColor: Colors.light.primary,
        headerTitleStyle: {
          fontWeight: Typography.weights.bold as any,
        },
        tabBarActiveTintColor: Colors.light.primary,
        tabBarInactiveTintColor: Colors.light.textMuted,
        tabBarStyle: {
          backgroundColor: Colors.light.surface,
          borderTopColor: Colors.light.border,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'My Elders',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="notifications-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="connect"
        options={{
          href: null,
          title: 'Connect Elder',
        }}
      />
      {/* Hide deep sub-routes from the tab bar */}
      <Tabs.Screen name="elder/[id]/adherence" options={{ href: null }} />
      <Tabs.Screen name="elder/[id]/history" options={{ href: null }} />
      <Tabs.Screen name="elder/[id]/index" options={{ href: null }} />
      <Tabs.Screen name="elder/[id]/medications" options={{ href: null }} />
      <Tabs.Screen name="elder/[id]/side-effects" options={{ href: null }} />
      <Tabs.Screen name="invites/index" options={{ href: null }} />
      <Tabs.Screen name="settings/index" options={{ href: null }} />
    </Tabs>
  );
}
