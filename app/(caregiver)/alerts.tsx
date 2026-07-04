import React from 'react';
import { View } from 'react-native';
import { EmptyState } from '@/components/ui/EmptyState';

export default function AlertsScreen() {
  return (
    <View style={{ flex: 1 }}>
      <EmptyState 
        icon="notifications-outline"
        title="No Alerts"
        description="Everything looks good! You will receive notifications here if an elder misses a dose or needs a refill."
      />
    </View>
  );
}
