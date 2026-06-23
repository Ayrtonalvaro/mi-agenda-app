import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors, typography, borderRadius, spacing, shadows } from '../theme';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
  fullWidth?: boolean;
}

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  style,
  fullWidth = true,
}: Props) => {
  const isDisabled = disabled || loading;

  const getContainerStyle = () => {
    const base: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: borderRadius.md,
      gap: spacing.sm,
    };

    if (fullWidth) base.width = '100%';

    switch (size) {
      case 'sm':
        base.paddingVertical = spacing.sm;
        base.paddingHorizontal = spacing.lg;
        break;
      case 'lg':
        base.paddingVertical = spacing.lg;
        base.paddingHorizontal = spacing.xxl;
        break;
      default:
        base.paddingVertical = 14;
        base.paddingHorizontal = spacing.xl;
    }

    switch (variant) {
      case 'primary':
        base.backgroundColor = isDisabled ? colors.textTertiary : colors.primary;
        base.shadowColor = colors.primary;
        base.shadowOffset = { width: 0, height: 4 };
        base.shadowOpacity = 0.3;
        base.shadowRadius = 8;
        base.elevation = 4;
        break;
      case 'secondary':
        base.backgroundColor = colors.secondary;
        base.shadowColor = colors.secondary;
        base.shadowOffset = { width: 0, height: 4 };
        base.shadowOpacity = 0.3;
        base.shadowRadius = 8;
        base.elevation = 4;
        break;
      case 'outline':
        base.backgroundColor = 'transparent';
        base.borderWidth = 2;
        base.borderColor = isDisabled ? colors.textTertiary : colors.primary;
        break;
      case 'ghost':
        base.backgroundColor = 'transparent';
        break;
    }

    return base;
  };

  const getTextColor = () => {
    if (isDisabled && variant !== 'outline' && variant !== 'ghost') return colors.white;
    if (isDisabled) return colors.textTertiary;
    if (variant === 'outline' || variant === 'ghost') return colors.primary;
    return colors.white;
  };

  return (
    <TouchableOpacity
      style={[getContainerStyle(), style]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={isDisabled}
    >
      {loading ? (
        <ActivityIndicator size="small" color={getTextColor()} />
      ) : (
        icon
      )}
      <Text style={[typography.button, { color: getTextColor() }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};
