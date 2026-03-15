/**
 * Creem Expo SDK — Type Definitions
 *
 * Mirrors the Creem REST API response shapes.
 * @see https://docs.creem.io/api-reference
 */

// ─── Configuration ──────────────────────────────────────────────

export interface CreemConfig {
  /** Your Creem API key (starts with `creem_test_` for test mode) */
  apiKey: string;
  /** Use the test API endpoint. Default: `true` */
  testMode?: boolean;
  /** Custom base URL override (advanced usage) */
  baseUrl?: string;
}

// ─── Checkout ───────────────────────────────────────────────────

export interface CheckoutCreateParams {
  /** The product ID to create a checkout for */
  productId: string;
  /** URL to redirect to after successful payment */
  successUrl: string;
  /** A unique request ID for idempotency */
  requestId?: string;
  /** Number of units (default: 1) */
  units?: number;
  /** Discount code to prefill */
  discountCode?: string;
  /** Pre-fill customer info */
  customer?: {
    id?: string;
    email?: string;
  };
  /** Additional custom fields (max 3) */
  customFields?: CustomField[];
  /** Arbitrary metadata to attach */
  metadata?: Record<string, string | number>;
}

export interface CustomField {
  type: 'text' | 'checkbox';
  key: string;
  label: string;
  optional?: boolean;
  text?: {
    maxLength?: number;
    minLength?: number;
  };
  checkbox?: {
    label: string;
  };
}

export interface CheckoutSession {
  id: string;
  mode: 'test' | 'prod' | 'sandbox';
  object: string;
  status: 'open' | 'completed' | 'expired';
  product: string;
  requestId?: string;
  units: number;
  order?: Order;
  subscription?: string;
  customer?: string;
  checkoutUrl: string;
  successUrl: string;
  metadata?: Record<string, string | number>;
}

// ─── Subscription ───────────────────────────────────────────────

export type SubscriptionStatus =
  | 'active'
  | 'canceled'
  | 'unpaid'
  | 'paused'
  | 'trialing'
  | 'scheduled_cancel';

export interface Subscription {
  id: string;
  mode: 'test' | 'prod' | 'sandbox';
  object: 'subscription';
  product: Product;
  customer: Customer;
  collectionMethod: string;
  status: SubscriptionStatus;
  createdAt: string;
  updatedAt: string;
  items: SubscriptionItem[];
  lastTransactionId?: string;
  lastTransactionDate?: string;
  nextTransactionDate?: string;
  currentPeriodStartDate?: string;
  currentPeriodEndDate?: string;
  canceledAt?: string;
}

export interface SubscriptionItem {
  id: string;
  mode: string;
  object: string;
  productId: string;
  priceId?: string;
  units: number;
}

export interface SubscriptionCancelParams {
  mode: 'immediate' | 'end_of_period';
}

// ─── Product ────────────────────────────────────────────────────

export interface Product {
  id: string;
  mode: 'test' | 'prod' | 'sandbox';
  object: string;
  name: string;
  description?: string;
  price: number;
  currency: string;
  billingType: 'one_time' | 'recurring';
  billingPeriod?: string;
  status: string;
  imageUrl?: string;
  productUrl?: string;
  defaultSuccessUrl?: string;
}

// ─── Customer ───────────────────────────────────────────────────

export interface Customer {
  id: string;
  mode: 'test' | 'prod' | 'sandbox';
  object: string;
  email: string;
  country?: string;
  name?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BillingLinks {
  customerPortalLink: string;
}

// ─── Order ──────────────────────────────────────────────────────

export interface Order {
  id: string;
  mode: string;
  object: string;
  product: string;
  amount: number;
  currency: string;
  status: string;
  type: string;
  createdAt: string;
  updatedAt: string;
  customer: string;
}

// ─── Checkout Component Props ───────────────────────────────────

export interface CreemCheckoutProps {
  /** Whether the checkout modal is visible */
  visible: boolean;
  /** The checkout URL from the API */
  checkoutUrl: string;
  /** Called when checkout succeeds (redirected to success URL) */
  onSuccess?: (data: { url: string }) => void;
  /** Called when the user dismisses the modal */
  onCancel?: () => void;
  /** Called on any error during checkout */
  onError?: (error: Error) => void;
  /** Custom loading indicator */
  renderLoading?: () => React.ReactNode;
}

// ─── Provider Props ─────────────────────────────────────────────

export interface CreemProviderProps {
  config: CreemConfig;
  children: React.ReactNode;
}

// ─── Context Value ──────────────────────────────────────────────

export interface CreemContextValue {
  config: CreemConfig;
  /** Create a checkout session and return the URL */
  checkout: (params: CheckoutCreateParams) => Promise<CheckoutSession>;
  /** Whether a checkout is currently being created */
  isLoading: boolean;
  /** Last error from any operation */
  error: Error | null;
  /** Clear the current error */
  clearError: () => void;
}

// ─── Hook Return Types ──────────────────────────────────────────

export interface UseCreemReturn {
  checkout: (params: CheckoutCreateParams) => Promise<CheckoutSession>;
  isLoading: boolean;
  error: Error | null;
  clearError: () => void;
}

export interface UseSubscriptionReturn {
  subscription: Subscription | null;
  isLoading: boolean;
  error: Error | null;
  /** Refresh subscription data */
  refresh: () => Promise<void>;
  /** Cancel the subscription */
  cancel: (params?: SubscriptionCancelParams) => Promise<void>;
  /** Open the customer billing portal */
  openPortal: () => Promise<void>;
}

// ─── Demo Mode ──────────────────────────────────────────────────

export interface DemoConfig {
  /** Enable demo mode (no real API calls) */
  enabled: boolean;
  /** Simulated delay in ms (default: 1500) */
  simulatedDelay?: number;
}
