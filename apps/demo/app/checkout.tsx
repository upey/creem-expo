/**
 * Checkout Screen — WebView payment flow
 *
 * In Demo Mode: shows a simulated checkout experience.
 * In Real Mode: loads the actual Creem checkout page in a WebView.
 */

import React, { useState, useCallback, useEffect, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { CreemCheckout } from 'creem-expo';
import { AppContext } from './_layout';
import { GlowButton } from '../components/ui/GlowButton';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import { DemoApi } from '../lib/demo';

export default function CheckoutScreen() {
  const router = useRouter();
  const { isDemo } = useContext(AppContext);
  const params = useLocalSearchParams<{
    checkoutUrl: string;
    productId: string;
    planName: string;
    demo?: string;
  }>();

  const [showWebView, setShowWebView] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // In demo mode, show a simulated checkout UI
  // In real mode, open the WebView immediately
  useEffect(() => {
    if (!isDemo && params.checkoutUrl) {
      setShowWebView(true);
    }
  }, [isDemo, params.checkoutUrl]);

  const handleDemoCheckout = useCallback(async () => {
    setIsProcessing(true);
    try {
      await DemoApi.completeCheckout(params.productId || 'prod_pro_002');
      router.replace({
        pathname: '/success',
        params: {
          planName: params.planName || 'Pro',
          demo: 'true',
        },
      });
    } catch (err) {
      console.error('Demo checkout failed:', err);
    } finally {
      setIsProcessing(false);
    }
  }, [params.productId, params.planName, router]);

  const handleWebViewSuccess = useCallback(
    (data: { url: string }) => {
      setShowWebView(false);
      router.replace({
        pathname: '/success',
        params: { planName: params.planName || 'Plan' },
      });
    },
    [params.planName, router],
  );

  const handleCancel = useCallback(() => {
    setShowWebView(false);
    router.back();
  }, [router]);

  // Demo Mode Checkout UI
  if (isDemo) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <GlowButton
              title="← Back"
              onPress={() => router.back()}
              variant="ghost"
              size="sm"
            />
          </View>

          {/* Simulated Checkout Card */}
          <View style={styles.demoCard}>
            <LinearGradient
              colors={['rgba(108,92,231,0.2)', 'rgba(108,92,231,0.05)']}
              style={styles.demoCardBg}
            />

            <Text style={styles.demoIcon}>🛒</Text>
            <Text style={styles.demoTitle}>Demo Checkout</Text>
            <Text style={styles.demoPlan}>{params.planName || 'Pro'} Plan</Text>

            <View style={styles.demoDetails}>
              <View style={styles.demoRow}>
                <Text style={styles.demoLabel}>Payment</Text>
                <Text style={styles.demoValue}>Test Card •••• 4242</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.demoRow}>
                <Text style={styles.demoLabel}>Email</Text>
                <Text style={styles.demoValue}>demo@creem.io</Text>
              </View>
              <View style={styles.divider} />
              <View style={styles.demoRow}>
                <Text style={styles.demoLabel}>Mode</Text>
                <Text style={[styles.demoValue, { color: Colors.status.pending }]}>
                  🎭 Simulated
                </Text>
              </View>
            </View>

            <GlowButton
              title="Complete Payment"
              onPress={handleDemoCheckout}
              loading={isProcessing}
              size="lg"
              style={styles.demoCta}
              icon="💳"
            />

            <Text style={styles.demoHint}>
              This is a simulated payment. No real charge will be made.
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  // Real Mode — WebView
  return (
    <SafeAreaView style={styles.safe}>
      {!showWebView && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.accent.primary} />
          <Text style={styles.loadingText}>Preparing checkout...</Text>
        </View>
      )}

      <CreemCheckout
        visible={showWebView}
        checkoutUrl={params.checkoutUrl || ''}
        onSuccess={handleWebViewSuccess}
        onCancel={handleCancel}
        onError={(err) => {
          console.error('Checkout error:', err);
          handleCancel();
        }}
      />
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
    paddingHorizontal: Spacing.md,
  },
  header: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    alignItems: 'flex-start',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  loadingText: {
    color: Colors.text.secondary,
    fontSize: 14,
  },

  // Demo Checkout
  demoCard: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    position: 'relative',
  },
  demoCardBg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: BorderRadius.xl,
    margin: Spacing.md,
  },
  demoIcon: {
    fontSize: 56,
    marginBottom: Spacing.md,
  },
  demoTitle: {
    color: Colors.text.primary,
    fontSize: 28,
    fontWeight: '800',
    marginBottom: Spacing.xs,
  },
  demoPlan: {
    color: Colors.accent.secondary,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: Spacing.xl,
  },
  demoDetails: {
    width: '100%',
    backgroundColor: Colors.bg.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
  },
  demoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  demoLabel: {
    color: Colors.text.tertiary,
    fontSize: 14,
  },
  demoValue: {
    color: Colors.text.primary,
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.border.subtle,
  },
  demoCta: {
    width: '100%',
  },
  demoHint: {
    color: Colors.text.tertiary,
    fontSize: 12,
    marginTop: Spacing.md,
    textAlign: 'center',
  },
});
