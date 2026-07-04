import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  style?: ViewStyle | ViewStyle[];
}

export const Badge = ({ label, variant = 'primary', style }: BadgeProps) => {
  const getBackgroundColor = () => {
    switch (variant) {
      case 'success': return Colors.light.success + '20'; // 20 hex is 12% opacity
      case 'warning': return Colors.light.warning + '20';
      case 'danger': return Colors.light.danger + '20';
      case 'info': return Colors.light.secondary + '20';
      case 'primary':
      default: return Colors.light.primary + '20';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'success': return Colors.light.success;
      case 'warning': return '#B45309'; // Darker amber for contrast
      case 'danger': return Colors.light.danger;
      case 'info': return Colors.light.secondary;
      case 'primary':
      default: return Colors.light.primary;
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: getBackgroundColor() }, style]}>
      <Text style={[styles.label, { color: getTextColor() }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Layout.spacing.sm,
    paddingVertical: Layout.spacing.xs / 2,
    borderRadius: Layout.borderRadius.full,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
  },
});
