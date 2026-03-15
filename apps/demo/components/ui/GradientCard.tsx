/**
 * GradientCard — Glassmorphism card with gradient border
 */

import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius } from '../../constants/theme';

interface GradientCardProps {
  children: React.ReactNode;
  gradient?: [string, string];
  style?: ViewStyle;
  highlighted?: boolean;
}

export function GradientCard({
  children,
  gradient = Colors.accent.gradient,
  style,
  highlighted = false,
}: GradientCardProps) {
  return (
    <View style={[styles.outerContainer, style]}>
      {highlighted && (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientBorder}
        />
      )}
      <View
        style={[
          styles.card,
          highlighted && styles.cardHighlighted,
        ]}
      >
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    position: 'relative',
    borderRadius: BorderRadius.lg,
  },
  gradientBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius.lg,
  },
  card: {
    backgroundColor: Colors.bg.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
    overflow: 'hidden',
  },
  cardHighlighted: {
    margin: 1.5,
    borderWidth: 0,
  },
});
