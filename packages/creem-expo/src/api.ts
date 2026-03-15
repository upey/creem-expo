/**
 * Creem API Client
 *
 * Low-level HTTP client for the Creem REST API.
 * Handles authentication, environment switching, and snake_case ↔ camelCase conversion.
 */

import type {
  CreemConfig,
  CheckoutCreateParams,
  CheckoutSession,
  Subscription,
  SubscriptionCancelParams,
  Product,
  Customer,
  BillingLinks,
} from './types';

// ─── Helpers ────────────────────────────────────────────────────

function toSnakeCase(str: string): string {
  return str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

function toCamelCase(str: string): string {
  return str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
}

function convertKeys<T>(obj: unknown, converter: (key: string) => string): T {
  if (obj === null || obj === undefined) return obj as T;
  if (Array.isArray(obj)) {
    return obj.map((item) => convertKeys(item, converter)) as T;
  }
  if (typeof obj === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
      result[converter(key)] = convertKeys(value, converter);
    }
    return result as T;
  }
  return obj as T;
}

function toApiPayload<T>(data: unknown): T {
  return convertKeys<T>(data, toSnakeCase);
}

function fromApiResponse<T>(data: unknown): T {
  return convertKeys<T>(data, toCamelCase);
}

// ─── API Error ──────────────────────────────────────────────────

export class CreemApiError extends Error {
  constructor(
    message: string,
    public readonly statusCode: number,
    public readonly traceId?: string,
  ) {
    super(message);
    this.name = 'CreemApiError';
  }
}

// ─── Client ─────────────────────────────────────────────────────

export class CreemApiClient {
  private readonly baseUrl: string;
  private readonly apiKey: string;

  constructor(config: CreemConfig) {
    this.apiKey = config.apiKey;
    if (config.baseUrl) {
      this.baseUrl = config.baseUrl;
    } else {
      this.baseUrl = config.testMode !== false
        ? 'https://test-api.creem.io/v1'
        : 'https://api.creem.io/v1';
    }
  }

  // ── HTTP primitives ────────────────────────────────────────────

  private async request<T>(
    method: 'GET' | 'POST' | 'PUT' | 'DELETE',
    path: string,
    body?: unknown,
    params?: Record<string, string>,
  ): Promise<T> {
    let url = `${this.baseUrl}${path}`;
    if (params) {
      const qs = new URLSearchParams(params).toString();
      url += `?${qs}`;
    }

    const headers: Record<string, string> = {
      'x-api-key': this.apiKey,
      'Content-Type': 'application/json',
    };

    const options: RequestInit = { method, headers };
    if (body) {
      options.body = JSON.stringify(toApiPayload(body));
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      const errorBody = await response.text();
      let message = `Creem API error (${response.status})`;
      let traceId: string | undefined;
      try {
        const parsed = JSON.parse(errorBody);
        message = parsed.message || parsed.error || message;
        traceId = parsed.trace_id;
      } catch {
        // use default message
      }
      throw new CreemApiError(message, response.status, traceId);
    }

    const json = await response.json();
    return fromApiResponse<T>(json);
  }

  // ── Checkouts ──────────────────────────────────────────────────

  async createCheckout(params: CheckoutCreateParams): Promise<CheckoutSession> {
    return this.request<CheckoutSession>('POST', '/checkouts', params);
  }

  async getCheckout(checkoutId: string): Promise<CheckoutSession> {
    return this.request<CheckoutSession>('GET', '/checkouts', undefined, {
      id: checkoutId,
    });
  }

  // ── Subscriptions ──────────────────────────────────────────────

  async getSubscription(subscriptionId: string): Promise<Subscription> {
    return this.request<Subscription>('GET', '/subscriptions', undefined, {
      subscription_id: subscriptionId,
    });
  }

  async cancelSubscription(
    subscriptionId: string,
    params?: SubscriptionCancelParams,
  ): Promise<Subscription> {
    return this.request<Subscription>('POST', '/subscriptions/cancel', {
      subscriptionId,
      ...params,
    });
  }

  // ── Products ───────────────────────────────────────────────────

  async getProduct(productId: string): Promise<Product> {
    return this.request<Product>('GET', `/products`, undefined, {
      id: productId,
    });
  }

  async listProducts(page = 1, limit = 10): Promise<Product[]> {
    return this.request<Product[]>('GET', '/products/search', undefined, {
      page: String(page),
      limit: String(limit),
    });
  }

  // ── Customers ──────────────────────────────────────────────────

  async getCustomer(customerId: string): Promise<Customer> {
    return this.request<Customer>('GET', '/customers', undefined, {
      id: customerId,
    });
  }

  async getCustomerBillingLinks(customerId: string): Promise<BillingLinks> {
    return this.request<BillingLinks>('POST', '/customers/billing-links', {
      customerId,
    });
  }
}
