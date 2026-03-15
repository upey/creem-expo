/**
 * PricingCard — Individual pricing plan card
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GradientCard } from './ui/GradientCard';
import { GlowButton } from './ui/GlowButton';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { PlanConfig, formatPrice } from '../constants/plans';

interface PricingCardProps {
  plan: PlanConfig;
  onSelect: (plan: PlanConfig) => void;
  loading?: boolean;
  currentPlan?: boolean;
}

export function PricingCard({ plan, onSelect, loading, currentPlan }: PricingCardProps) {
  return (
    <GradientCard
      highlighted={plan.popular}
      gradient={plan.gradient as [string, string]}
      style={styles.container}
    >
      <View style={styles.content}>
        {/* Badge */}
        {plan.badge && (
          <LinearGradient
            colors={plan.gradient as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.badge}
          >
            <Text style={styles.badgeText}>{plan.badge}</Text>
          </LinearGradient>
        )}

        {/* Plan Name */}
        <Text style={styles.planName}>{plan.name}</Text>
        <Text style={styles.planDescription}>{plan.description}</Text>

        {/* Price */}
        <View style={styles.priceRow}>
          <Text style={styles.priceAmount}>{formatPrice(plan.price)}</Text>
          <Text style={styles.pricePeriod}>{plan.period}</Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {plan.features.map((feature, idx) => (
            <View key={idx} style={styles.featureRow}>
              <Text style={styles.checkmark}>✓</Text>
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <GlowButton
          title={currentPlan ? 'Current Plan' : 'Get Started'}
          onPress={() => onSelect(plan)}
          gradient={plan.gradient as [string, string]}
          loading={loading}
          disabled={currentPlan}
          variant={plan.popular ? 'primary' : 'secondary'}
          size="lg"
          style={styles.cta}
        />
      </View>
    </GradientCard>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  content: {
    padding: Spacing.lg,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.md,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  planName: {
    color: Colors.text.primary,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  planDescription: {
    color: Colors.text.secondary,
    fontSize: 14,
    marginBottom: Spacing.md,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.lg,
  },
  priceAmount: {
    color: Colors.text.primary,
    fontSize: 40,
    fontWeight: '800',
    letterSpacing: -1,
  },
  pricePeriod: {
    color: Colors.text.tertiary,
    fontSize: 16,
    marginLeft: 4,
  },
  features: {
    marginBottom: Spacing.lg,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkmark: {
    color: Colors.text.success,
    fontSize: 14,
    fontWeight: '700',
    marginRight: 10,
    width: 20,
  },
  featureText: {
    color: Colors.text.secondary,
    fontSize: 14,
    flex: 1,
  },
  cta: {
    marginTop: Spacing.sm,
  },
});
