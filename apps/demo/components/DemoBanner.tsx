/**
 * DemoBanner — Shows a notice when running in Demo Mode
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Spacing } from '../constants/theme';

export function DemoBanner() {
  return (
    <LinearGradient
      colors={['rgba(254,202,87,0.15)', 'rgba(254,202,87,0.05)']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <Text style={styles.icon}>🎭</Text>
      <View style={styles.textContainer}>
        <Text style={styles.title}>Demo Mode</Text>
        <Text style={styles.description}>
          No real API key needed. All actions are simulated.
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.md,
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(254,202,87,0.2)',
  },
  icon: {
    fontSize: 20,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    color: '#FECA57',
    fontSize: 13,
    fontWeight: '700',
  },
  description: {
    color: 'rgba(254,202,87,0.7)',
    fontSize: 11,
    marginTop: 1,
  },
});
