import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

export default function ElderMedications() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Full medications list coming soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.light.background },
  text: { color: Colors.light.textMuted },
});
