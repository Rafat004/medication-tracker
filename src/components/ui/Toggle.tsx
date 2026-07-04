import React from 'react';
import { Switch, ViewStyle, Platform } from 'react-native';
import { Colors } from '@/constants/colors';

interface ToggleProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
}

export const Toggle = ({ value, onValueChange, disabled = false, style }: ToggleProps) => {
  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
      trackColor={{ false: Colors.light.border, true: Colors.light.primary }}
      thumbColor={Platform.OS === 'ios' ? '#FFFFFF' : value ? Colors.light.surface : '#f4f3f4'}
      ios_backgroundColor={Colors.light.border}
      style={style}
    />
  );
};
