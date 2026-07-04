import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';

interface DividerProps {
  style?: ViewStyle | ViewStyle[];
  vertical?: boolean;
}

export const Divider = ({ style, vertical = false }: DividerProps) => {
  return (
    <View
      style={[
        vertical ? styles.vertical : styles.horizontal,
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  horizontal: {
    height: 1,
    backgroundColor: Colors.light.border,
    width: '100%',
    marginVertical: Layout.spacing.md,
  },
  vertical: {
    width: 1,
    backgroundColor: Colors.light.border,
    height: '100%',
    marginHorizontal: Layout.spacing.md,
  },
});
