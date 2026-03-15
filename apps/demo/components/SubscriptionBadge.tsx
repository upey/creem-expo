/**
 * SubscriptionBadge — Status indicator for subscription state
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, BorderRadius } from '../constants/theme';
import type { SubscriptionStatus } from 'creem-expo';

interface SubscriptionBadgeProps {
  status: SubscriptionStatus;
  size?: 'sm' | 'md';
}

const STATUS_CONFIG: Record<
  SubscriptionStatus,
  { label: string; color: string; bg: string }
> = {
  active: {
    label: 'Active',
    color: Colors.status.active,
    bg: 'rgba(0,210,160,0.12)',
  },
  canceled: {
    label: 'Canceled',
    color: Colors.status.inactive,
    bg: 'rgba(255,107,107,0.12)',
  },
  unpaid: {
    label: 'Unpaid',
    color: Colors.status.inactive,
    bg: 'rgba(255,107,107,0.12)',
  },
  paused: {
    label: 'Paused',
    color: Colors.status.pending,
    bg: 'rgba(254,202,87,0.12)',
  },
  trialing: {
    label: 'Trial',
    color: Colors.status.trial,
    bg: 'rgba(116,185,255,0.12)',
  },
  scheduled_cancel: {
    label: 'Canceling',
    color: Colors.status.pending,
    bg: 'rgba(254,202,87,0.12)',
  },
};

export function SubscriptionBadge({ status, size = 'md' }: SubscriptionBadgeProps) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.active;

  return (
    <View
      style={[
        styles.badge,
        { backgroundColor: config.bg },
        size === 'sm' && styles.badgeSm,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text
        style={[
          styles.label,
          { color: config.color },
          size === 'sm' && styles.labelSm,
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  labelSm: {
    fontSize: 11,
  },
});
