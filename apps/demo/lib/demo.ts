/**
 * Demo Mode — Mock API & State Management
 *
 * Allows the demo app to run without a real Creem API key.
 * Simulates checkout flow, subscription lifecycle, and all UI states.
 */

import type {
  CheckoutSession,
  Subscription,
  Product,
  Customer,
  BillingLinks,
} from 'creem-expo';

// ─── Mock Data ──────────────────────────────────────────────────

const MOCK_CUSTOMER: Customer = {
  id: 'cust_demo_001',
  mode: 'test',
  object: 'customer',
  email: 'demo@creem.io',
  country: 'US',
  name: 'Demo User',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-03-15T00:00:00Z',
};

const MOCK_PRODUCTS: Record<string, Product> = {
  prod_starter_001: {
    id: 'prod_starter_001',
    mode: 'test',
    object: 'product',
    name: 'Starter Plan',
    description: 'Perfect for side projects',
    price: 900,
    currency: 'USD',
    billingType: 'recurring',
    billingPeriod: 'every-month',
    status: 'active',
  },
  prod_pro_002: {
    id: 'prod_pro_002',
    mode: 'test',
    object: 'product',
    name: 'Pro Plan',
    description: 'For growing businesses',
    price: 2900,
    currency: 'USD',
    billingType: 'recurring',
    billingPeriod: 'every-month',
    status: 'active',
  },
  prod_enterprise_003: {
    id: 'prod_enterprise_003',
    mode: 'test',
    object: 'product',
    name: 'Enterprise Plan',
    description: 'For scaling teams',
    price: 9900,
    currency: 'USD',
    billingType: 'recurring',
    billingPeriod: 'every-month',
    status: 'active',
  },
};

// ─── State ──────────────────────────────────────────────────────

let mockSubscription: Subscription | null = null;

// ─── Mock API ───────────────────────────────────────────────────

export const DemoApi = {
  async createCheckout(
    productId: string,
    successUrl: string,
  ): Promise<CheckoutSession> {
    await simulateDelay(800);

    return {
      id: `chk_demo_${Date.now()}`,
      mode: 'test',
      object: 'checkout',
      status: 'open',
      product: productId,
      units: 1,
      checkoutUrl: `https://test-api.creem.io/checkout/demo_${Date.now()}`,
      successUrl: successUrl,
      metadata: { demo: 'true' },
    };
  },

  async completeCheckout(productId: string): Promise<Subscription> {
    await simulateDelay(1200);

    const product = MOCK_PRODUCTS[productId] || MOCK_PRODUCTS.prod_pro_002;
    const now = new Date().toISOString();

    mockSubscription = {
      id: `sub_demo_${Date.now()}`,
      mode: 'test',
      object: 'subscription',
      product,
      customer: MOCK_CUSTOMER,
      collectionMethod: 'charge_automatically',
      status: 'active',
      createdAt: now,
      updatedAt: now,
      items: [
        {
          id: `item_demo_${Date.now()}`,
          mode: 'test',
          object: 'subscription_item',
          productId: product.id,
          units: 1,
        },
      ],
      currentPeriodStartDate: now,
      currentPeriodEndDate: getNextMonth(now),
      nextTransactionDate: getNextMonth(now),
    };

    return mockSubscription;
  },

  async getSubscription(): Promise<Subscription | null> {
    await simulateDelay(500);
    return mockSubscription;
  },

  async cancelSubscription(): Promise<Subscription | null> {
    await simulateDelay(600);
    if (mockSubscription) {
      mockSubscription = {
        ...mockSubscription,
        status: 'scheduled_cancel',
        canceledAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return mockSubscription;
  },

  async getBillingLinks(): Promise<BillingLinks> {
    await simulateDelay(400);
    return {
      customerPortalLink: 'https://test-api.creem.io/portal/demo',
    };
  },

  reset() {
    mockSubscription = null;
  },

  getSubscriptionSync(): Subscription | null {
    return mockSubscription;
  },
};

// ─── Helpers ────────────────────────────────────────────────────

function simulateDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getNextMonth(dateStr: string): string {
  const date = new Date(dateStr);
  date.setMonth(date.getMonth() + 1);
  return date.toISOString();
}
