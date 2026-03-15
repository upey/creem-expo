/**
 * GlowButton — Animated CTA button with glow effect
 */

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing } from '../../constants/theme';

interface GlowButtonProps {
  title: string;
  onPress: () => void;
  gradient?: [string, string];
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  style?: ViewStyle;
  icon?: string;
}

export function GlowButton({
  title,
  onPress,
  gradient = Colors.accent.gradient,
  loading = false,
  disabled = false,
  variant = 'primary',
  size = 'md',
  style,
  icon,
}: GlowButtonProps) {
  const isDisabled = disabled || loading;

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        style={[styles.ghost, sizeStyles[size], isDisabled && styles.disabled, style]}
        activeOpacity={0.7}
      >
        <Text style={[styles.ghostText, sizeTextStyles[size]]}>
          {icon ? `${icon} ${title}` : title}
        </Text>
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={isDisabled}
        style={[styles.secondary, sizeStyles[size], isDisabled && styles.disabled, style]}
        activeOpacity={0.7}
      >
        {loading ? (
          <ActivityIndicator color={Colors.accent.primary} size="small" />
        ) : (
          <Text style={[styles.secondaryText, sizeTextStyles[size]]}>
            {icon ? `${icon} ${title}` : title}
          </Text>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.8}
      style={[isDisabled && styles.disabled, style]}
    >
      {/* Glow shadow layer */}
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.primary, sizeStyles[size]]}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <Text style={[styles.primaryText, sizeTextStyles[size]]}>
            {icon ? `${icon} ${title}` : title}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const sizeStyles: Record<string, ViewStyle> = {
  sm: { paddingVertical: 8, paddingHorizontal: 16 },
  md: { paddingVertical: 14, paddingHorizontal: 24 },
  lg: { paddingVertical: 18, paddingHorizontal: 32 },
};

const sizeTextStyles: Record<string, { fontSize: number }> = {
  sm: { fontSize: 13 },
  md: { fontSize: 15 },
  lg: { fontSize: 17 },
};

const styles = StyleSheet.create({
  primary: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  secondary: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(108,92,231,0.12)',
    borderWidth: 1,
    borderColor: Colors.border.accent,
  },
  secondaryText: {
    color: Colors.accent.secondary,
    fontWeight: '600',
  },
  ghost: {
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  disabled: {
    opacity: 0.5,
  },
});
