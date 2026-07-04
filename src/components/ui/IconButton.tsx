import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';

interface IconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
  size?: number;
  disabled?: boolean;
  style?: ViewStyle | ViewStyle[];
  variant?: 'solid' | 'outline' | 'ghost';
}

export const IconButton = ({
  icon,
  onPress,
  color = Colors.light.text,
  size = 24,
  disabled = false,
  style,
  variant = 'ghost',
}: IconButtonProps) => {
  const getBackgroundColor = () => {
    if (disabled) return Colors.light.border;
    switch (variant) {
      case 'solid': return Colors.light.primary;
      case 'outline': return 'transparent';
      case 'ghost': return 'transparent';
      default: return 'transparent';
    }
  };

  const getIconColor = () => {
    if (disabled) return Colors.light.textMuted;
    if (variant === 'solid') return Colors.light.surface;
    return color;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        styles.container,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: variant === 'outline' ? Colors.light.border : 'transparent',
          borderWidth: variant === 'outline' ? 1 : 0,
          padding: Layout.spacing.sm,
          borderRadius: Layout.borderRadius.full,
        },
        style,
      ]}
    >
      <Ionicons name={icon} size={size} color={getIconColor()} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
