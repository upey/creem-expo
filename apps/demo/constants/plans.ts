/**
 * Product & Plan Configuration
 *
 * In Demo Mode, these mock products are used.
 * In production, replace the IDs with your real Creem product IDs.
 */

export interface PlanConfig {
  id: string;
  productId: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  period: string;
  features: string[];
  popular?: boolean;
  badge?: string;
  gradient: [string, string];
}

export const PLANS: PlanConfig[] = [
  {
    id: 'starter',
    productId: 'prod_starter_001',
    name: 'Starter',
    description: 'Perfect for side projects',
    price: 900,
    currency: 'USD',
    period: '/month',
    features: [
      '1,000 API calls/month',
      'Basic analytics',
      'Community support',
      '1 project',
    ],
    gradient: ['#667eea', '#764ba2'],
  },
  {
    id: 'pro',
    productId: 'prod_pro_002',
    name: 'Pro',
    description: 'For growing businesses',
    price: 2900,
    currency: 'USD',
    period: '/month',
    popular: true,
    badge: 'Most Popular',
    features: [
      '50,000 API calls/month',
      'Advanced analytics',
      'Priority support',
      '10 projects',
      'Custom domains',
      'Team collaboration',
    ],
    gradient: ['#6C5CE7', '#a855f7'],
  },
  {
    id: 'enterprise',
    productId: 'prod_enterprise_003',
    name: 'Enterprise',
    description: 'For scaling teams',
    price: 9900,
    currency: 'USD',
    period: '/month',
    badge: 'Best Value',
    features: [
      'Unlimited API calls',
      'Custom analytics',
      'Dedicated support',
      'Unlimited projects',
      'SLA guarantee',
      'SSO & SAML',
      'Audit logs',
    ],
    gradient: ['#f093fb', '#f5576c'],
  },
];

/** Format price from cents to display string */
export function formatPrice(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
  }).format(cents / 100);
}
