import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';

interface SelectProps {
  label?: string;
  value: string;
  placeholder?: string;
  error?: string;
  onPress: () => void;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
}

export const Select = ({
  label,
  value,
  placeholder,
  error,
  onPress,
  disabled = false,
  style,
}: SelectProps) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.7}
        style={[
          styles.selectContainer,
          {
            borderColor: error ? Colors.light.danger : Colors.light.border,
            backgroundColor: disabled ? Colors.light.background : Colors.light.surface,
          },
          style,
        ]}
      >
        <Text
          style={[
            styles.valueText,
            { color: value ? Colors.light.text : Colors.light.textMuted },
          ]}
        >
          {value || placeholder}
        </Text>
        <Ionicons name="chevron-down" size={20} color={Colors.light.textMuted} />
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.medium,
    color: Colors.light.text,
    marginBottom: Layout.spacing.xs,
  },
  selectContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: Layout.borderRadius.md,
    minHeight: 48,
    paddingHorizontal: Layout.spacing.md,
  },
  valueText: {
    fontSize: Typography.sizes.md,
  },
  errorText: {
    fontSize: Typography.sizes.xs,
    color: Colors.light.danger,
    marginTop: Layout.spacing.xs,
  },
});
