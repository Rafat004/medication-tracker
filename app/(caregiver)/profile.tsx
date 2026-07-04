import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button } from '@/components/ui/Button';
import { useAuthContext } from '@/context/AuthContext';
import { Layout } from '@/constants/layout';

export default function CaregiverProfileScreen() {
  const { signOut } = useAuthContext();

  return (
    <View style={styles.container}>
      <Button 
        title="Sign Out" 
        variant="danger" 
        onPress={signOut} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Layout.spacing.xl,
    justifyContent: 'flex-end',
  }
});
