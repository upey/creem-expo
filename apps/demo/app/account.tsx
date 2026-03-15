/**
 * Account Screen — Subscription Management
 *
 * Shows current subscription status, plan details,
 * and provides actions for cancellation and billing portal.
 */

import React, { useContext, useState, useCallback, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { AppContext } from './_layout';
import { DemoBanner } from '../components/DemoBanner';
import { SubscriptionBadge } from '../components/SubscriptionBadge';
import { GlowButton } from '../components/ui/GlowButton';
import { GradientCard } from '../components/ui/GradientCard';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { formatPrice } from '../constants/plans';
import { DemoApi } from '../lib/demo';
import type { Subscription } from 'creem-expo';

export default function AccountScreen() {
  const router = useRouter();
  const { isDemo } = useContext(AppContext);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadSubscription = useCallback(async () => {
    if (!isDemo) return;
    setIsLoading(true);
    try {
      const sub = await DemoApi.getSubscription();
      setSubscription(sub);
    } catch (err) {
      console.error('Failed to load subscription:', err);
    } finally {
      setIsLoading(false);
    }
  }, [isDemo]);

  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await loadSubscription();
    setIsRefreshing(false);
  }, [loadSubscription]);

  const handleCancel = useCallback(() => {
    Alert.alert(
      'Cancel Subscription',
      'Are you sure you want to cancel? Your access will continue until the end of the billing period.',
      [
        { text: 'Keep Plan', style: 'cancel' },
        {
          text: 'Cancel Plan',
          style: 'destructive',
          onPress: async () => {
            try {
              const updated = await DemoApi.cancelSubscription();
              setSubscription(updated);
            } catch (err) {
              console.error('Cancel failed:', err);
            }
          },
        },
      ],
    );
  }, []);

  const handleReset = useCallback(() => {
    DemoApi.reset();
    setSubscription(null);
  }, []);

  useEffect(() => {
    loadSubscription();
  }, [loadSubscription]);

  // Handle polling for updates
  useEffect(() => {
    // Check for subscription on focus
    const sub = DemoApi.getSubscriptionSync();
    if (sub && !subscription) {
      setSubscription(sub);
    }
  });

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.accent.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <LinearGradient
            colors={['rgba(108,92,231,0.15)', 'rgba(108,92,231,0)']}
            style={styles.headerBg}
          />
          <Text style={styles.headerEmoji}>👤</Text>
          <Text style={styles.headerTitle}>My Account</Text>
          <Text style={styles.headerSubtitle}>
            Manage your subscription and billing
          </Text>
        </View>

        {isDemo && <DemoBanner />}

        {/* Content */}
        <View style={styles.content}>
          {subscription ? (
            // Active Subscription View
            <>
              {/* Subscription Card */}
              <GradientCard highlighted gradient={['#6C5CE7', '#a855f7']}>
                <View style={styles.subCard}>
                  <View style={styles.subHeader}>
                    <View>
                      <Text style={styles.subPlanName}>
                        {subscription.product.name}
                      </Text>
                      <Text style={styles.subPlanDesc}>
                        {subscription.product.description}
                      </Text>
                    </View>
                    <SubscriptionBadge status={subscription.status} />
                  </View>

                  <View style={styles.subPrice}>
                    <Text style={styles.subPriceAmount}>
                      {formatPrice(subscription.product.price)}
                    </Text>
                    <Text style={styles.subPricePeriod}>/month</Text>
                  </View>

                  {/* Billing Timeline */}
                  <View style={styles.timeline}>
                    <View style={styles.timelineItem}>
                      <Text style={styles.timelineLabel}>Current Period</Text>
                      <Text style={styles.timelineValue}>
                        {formatDate(subscription.currentPeriodStartDate)} →{' '}
                        {formatDate(subscription.currentPeriodEndDate)}
                      </Text>
                    </View>
                    {subscription.nextTransactionDate && (
                      <View style={styles.timelineItem}>
                        <Text style={styles.timelineLabel}>Next Billing</Text>
                        <Text style={styles.timelineValue}>
                          {formatDate(subscription.nextTransactionDate)}
                        </Text>
                      </View>
                    )}
                    {subscription.canceledAt && (
                      <View style={styles.timelineItem}>
                        <Text style={[styles.timelineLabel, { color: Colors.text.error }]}>
                          Canceled At
                        </Text>
                        <Text style={[styles.timelineValue, { color: Colors.text.error }]}>
                          {formatDate(subscription.canceledAt)}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
              </GradientCard>

              {/* Actions */}
              <View style={styles.actions}>
                <GlowButton
                  title="Billing Portal"
                  onPress={() => {
                    Alert.alert(
                      'Billing Portal',
                      'In production, this opens the Creem customer portal for managing payment methods and invoices.',
                    );
                  }}
                  variant="secondary"
                  size="md"
                  icon="🔗"
                  style={styles.actionButton}
                />
                {subscription.status === 'active' && (
                  <GlowButton
                    title="Cancel Subscription"
                    onPress={handleCancel}
                    variant="ghost"
                    size="md"
                    icon="⚠️"
                    style={styles.actionButton}
                  />
                )}
              </View>

              {/* Customer Info */}
              <GradientCard style={styles.infoCard}>
                <View style={styles.infoContent}>
                  <Text style={styles.infoTitle}>Customer Info</Text>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>
                      {subscription.customer.email}
                    </Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Customer ID</Text>
                    <Text style={[styles.infoValue, styles.monospace]}>
                      {subscription.customer.id}
                    </Text>
                  </View>
                  <View style={styles.divider} />
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Subscription ID</Text>
                    <Text style={[styles.infoValue, styles.monospace]}>
                      {subscription.id}
                    </Text>
                  </View>
                </View>
              </GradientCard>

              {/* Demo Reset */}
              {isDemo && (
                <GlowButton
                  title="Reset Demo"
                  onPress={handleReset}
                  variant="ghost"
                  size="sm"
                  icon="🔄"
                  style={styles.resetButton}
                />
              )}
            </>
          ) : (
            // No Subscription View
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={styles.emptyTitle}>No Active Subscription</Text>
              <Text style={styles.emptySubtitle}>
                Choose a plan to get started with Creem payments.
              </Text>
              <GlowButton
                title="Browse Plans"
                onPress={() => router.replace('/')}
                size="lg"
                style={styles.emptyAction}
                icon="💎"
              />
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function formatDate(dateStr?: string): string {
  if (!dateStr) return '-';
  try {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: Spacing.lg,
    position: 'relative',
  },
  headerBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 180,
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  headerTitle: {
    color: Colors.text.primary,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    color: Colors.text.secondary,
    fontSize: 14,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
  },

  // Subscription Card
  subCard: {
    padding: Spacing.lg,
  },
  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  subPlanName: {
    color: Colors.text.primary,
    fontSize: 20,
    fontWeight: '700',
  },
  subPlanDesc: {
    color: Colors.text.secondary,
    fontSize: 13,
    marginTop: 2,
  },
  subPrice: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.lg,
  },
  subPriceAmount: {
    color: Colors.text.primary,
    fontSize: 32,
    fontWeight: '800',
  },
  subPricePeriod: {
    color: Colors.text.tertiary,
    fontSize: 14,
    marginLeft: 4,
  },
  timeline: {
    gap: 12,
  },
  timelineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  timelineLabel: {
    color: Colors.text.tertiary,
    fontSize: 13,
  },
  timelineValue: {
    color: Colors.text.secondary,
    fontSize: 13,
    fontWeight: '500',
  },

  // Actions
  actions: {
    marginTop: Spacing.lg,
    gap: 8,
  },
  actionButton: {
    width: '100%',
  },

  // Info Card
  infoCard: {
    marginTop: Spacing.lg,
  },
  infoContent: {
    padding: Spacing.lg,
  },
  infoTitle: {
    color: Colors.text.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    color: Colors.text.tertiary,
    fontSize: 13,
  },
  infoValue: {
    color: Colors.text.secondary,
    fontSize: 13,
    fontWeight: '500',
  },
  monospace: {
    fontFamily: 'monospace',
    fontSize: 11,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border.subtle,
  },

  // Reset
  resetButton: {
    marginTop: Spacing.xl,
    alignSelf: 'center',
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingTop: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    color: Colors.text.primary,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    color: Colors.text.secondary,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.xl,
  },
  emptyAction: {
    width: '100%',
  },
});
