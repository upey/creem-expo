/**
 * Home Screen — Product Listing + Pricing Plans
 *
 * Shows all available plans with a premium dark UI.
 * Tapping a plan initiates the checkout flow.
 */

import React, { useContext, useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Animated,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useCreem } from 'creem-expo';
import { AppContext } from './_layout';
import { DemoBanner } from '../components/DemoBanner';
import { PricingCard } from '../components/PricingCard';
import { PLANS, PlanConfig } from '../constants/plans';
import { Colors, Spacing } from '../constants/theme';
import { DemoApi } from '../lib/demo';

export default function HomeScreen() {
  const router = useRouter();
  const { isDemo } = useContext(AppContext);
  const { checkout, isLoading } = useCreem();
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  const handleSelectPlan = useCallback(
    async (plan: PlanConfig) => {
      setSelectedPlanId(plan.id);

      try {
        if (isDemo) {
          // Demo Mode: simulate checkout creation
          const session = await DemoApi.createCheckout(
            plan.productId,
            'creemexpo://checkout/success',
          );
          router.push({
            pathname: '/checkout',
            params: {
              checkoutUrl: session.checkoutUrl,
              productId: plan.productId,
              planName: plan.name,
              demo: 'true',
            },
          });
        } else {
          // Real Mode: create actual checkout via Creem API
          const session = await checkout({
            productId: plan.productId,
            successUrl: 'creemexpo://checkout/success',
            metadata: { planId: plan.id },
          });
          router.push({
            pathname: '/checkout',
            params: {
              checkoutUrl: session.checkoutUrl,
              productId: plan.productId,
              planName: plan.name,
            },
          });
        }
      } catch (err) {
        console.error('Checkout creation failed:', err);
      } finally {
        setSelectedPlanId(null);
      }
    },
    [isDemo, checkout, router],
  );

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <View style={styles.hero}>
          <LinearGradient
            colors={['rgba(108,92,231,0.2)', 'rgba(108,92,231,0)']}
            style={styles.heroBg}
          />
          <Text style={styles.heroEmoji}>⚡</Text>
          <Text style={styles.heroTitle}>Choose Your Plan</Text>
          <Text style={styles.heroSubtitle}>
            Start building with Creem payments.{'\n'}
            Cancel anytime, no questions asked.
          </Text>
        </View>

        {/* Demo Banner */}
        {isDemo && <DemoBanner />}

        {/* Pricing Cards */}
        <View style={styles.cards}>
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              onSelect={handleSelectPlan}
              loading={selectedPlanId === plan.id && isLoading}
            />
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Powered by{' '}
            <Text style={styles.footerBrand}>Creem</Text>
            {' '}• Secure payments worldwide
          </Text>
          <Text style={styles.footerSubtext}>
            All prices in USD. Taxes calculated at checkout.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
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
  hero: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    position: 'relative',
  },
  heroBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
  },
  heroEmoji: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  heroTitle: {
    color: Colors.text.primary,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: Spacing.sm,
  },
  heroSubtitle: {
    color: Colors.text.secondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  cards: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
  },
  footerText: {
    color: Colors.text.tertiary,
    fontSize: 13,
    textAlign: 'center',
  },
  footerBrand: {
    color: Colors.accent.secondary,
    fontWeight: '700',
  },
  footerSubtext: {
    color: Colors.text.tertiary,
    fontSize: 11,
    marginTop: 4,
    textAlign: 'center',
  },
});
