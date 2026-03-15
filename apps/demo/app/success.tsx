/**
 * Success Screen — Payment Confirmation
 *
 * Shown after a successful checkout. Displays a celebration animation
 * and subscription details.
 */

import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Animated,
  Easing,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { GlowButton } from '../components/ui/GlowButton';
import { Colors, Spacing, BorderRadius } from '../constants/theme';

export default function SuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    planName: string;
    demo?: string;
  }>();

  // Animations
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Entrance animation sequence
    Animated.sequence([
      // Checkmark pop-in
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      // Content fade-in
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 400,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Background Glow */}
        <LinearGradient
          colors={['rgba(0,210,160,0.15)', 'rgba(0,210,160,0)']}
          style={styles.bgGlow}
        />

        {/* Checkmark */}
        <Animated.View
          style={[
            styles.checkmarkContainer,
            { transform: [{ scale: scaleAnim }] },
          ]}
        >
          <LinearGradient
            colors={['#00D2A0', '#00B89C']}
            style={styles.checkmarkCircle}
          >
            <Text style={styles.checkmark}>✓</Text>
          </LinearGradient>
        </Animated.View>

        {/* Content */}
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Text style={styles.title}>Payment Successful!</Text>
          <Text style={styles.subtitle}>
            You're now subscribed to the{' '}
            <Text style={styles.planName}>{params.planName || 'Pro'}</Text> plan.
          </Text>

          {/* Details Card */}
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Status</Text>
              <View style={styles.activeBadge}>
                <View style={styles.activeDot} />
                <Text style={styles.activeText}>Active</Text>
              </View>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Plan</Text>
              <Text style={styles.detailValue}>{params.planName || 'Pro'}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Billing</Text>
              <Text style={styles.detailValue}>Monthly</Text>
            </View>
            {params.demo && (
              <>
                <View style={styles.divider} />
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Mode</Text>
                  <Text style={[styles.detailValue, { color: Colors.status.pending }]}>
                    🎭 Demo
                  </Text>
                </View>
              </>
            )}
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <GlowButton
              title="View My Account"
              onPress={() => router.replace('/account')}
              size="lg"
              style={styles.primaryAction}
            />
            <GlowButton
              title="Back to Plans"
              onPress={() => router.replace('/')}
              variant="ghost"
              size="md"
            />
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  bgGlow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '50%',
  },
  checkmarkContainer: {
    marginBottom: Spacing.xl,
  },
  checkmarkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00D2A0',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
  },
  content: {
    alignItems: 'center',
    width: '100%',
  },
  title: {
    color: Colors.text.primary,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    color: Colors.text.secondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  planName: {
    color: Colors.accent.secondary,
    fontWeight: '700',
  },
  detailsCard: {
    width: '100%',
    backgroundColor: Colors.bg.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
    marginBottom: Spacing.xl,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailLabel: {
    color: Colors.text.tertiary,
    fontSize: 14,
  },
  detailValue: {
    color: Colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border.subtle,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,210,160,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.status.active,
    marginRight: 6,
  },
  activeText: {
    color: Colors.status.active,
    fontSize: 13,
    fontWeight: '600',
  },
  actions: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },
  primaryAction: {
    width: '100%',
  },
});
