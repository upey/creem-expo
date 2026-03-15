# 🍦 creem-expo

> **Creem payment integration SDK for Expo/React Native apps**
>
> Mobile-first checkout, subscription management, and billing portal — in a single package.

[![Expo SDK](https://img.shields.io/badge/Expo%20SDK-55-blue.svg)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-blue.svg)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

---

## ✨ Features

- 🔒 **Secure WebView Checkout** — Modal-based payment flow with deep link callbacks
- 📱 **Mobile-first Design** — Built specifically for Expo managed workflow
- 🎭 **Demo Mode** — Clone and run instantly without API keys
- 🔄 **Subscription Management** — View, cancel, and manage billing
- ⚡ **TypeScript Strict** — Full type safety with auto-generated types
- 🎨 **Premium UI Components** — Dark theme with glassmorphism and animations
- 🔗 **Deep Link Handling** — Automatic success/cancel URL interception

---

## 📁 Project Structure

```
creem-expo/
├── packages/
│   └── creem-expo/              # 📦 Publishable SDK package
│       └── src/
│           ├── CreemProvider.tsx     # React Context + Config
│           ├── CreemCheckout.tsx     # WebView Modal Component
│           ├── useCreem.ts          # Checkout Hook
│           ├── useSubscription.ts   # Subscription Hook
│           ├── api.ts               # REST API Client
│           ├── types.ts             # TypeScript Definitions
│           └── index.ts             # Barrel Export
│
├── apps/
│   └── demo/                    # 📱 Demo Expo App
│       ├── app/                     # Expo Router Pages
│       │   ├── _layout.tsx          # Root Layout + Tabs
│       │   ├── index.tsx            # Plans/Pricing
│       │   ├── checkout.tsx         # Checkout Flow
│       │   ├── success.tsx          # Payment Success
│       │   └── account.tsx          # Subscription Mgmt
│       ├── components/              # UI Components
│       ├── constants/               # Theme + Plans Config
│       └── lib/                     # Demo Mode Mock API
│
└── package.json                 # Monorepo Root
```

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/creem-expo.git
cd creem-expo
npm install
```

### 2. Run the Demo App

```bash
# Demo Mode — no API key needed!
npm run dev

# Or with a real test key:
EXPO_PUBLIC_CREEM_API_KEY=creem_test_YOUR_KEY npm run dev
```

### 3. Open in Expo Go

Scan the QR code with Expo Go (iOS/Android) or press `w` for web preview.

---

## 📦 SDK Usage

### Installation (for your own project)

```bash
npm install creem-expo react-native-webview expo-linking
```

### Basic Setup

```tsx
// App.tsx or _layout.tsx
import { CreemProvider } from 'creem-expo';

export default function App() {
  return (
    <CreemProvider
      config={{
        apiKey: 'creem_test_YOUR_API_KEY',
        testMode: true,  // Use test API endpoint
      }}
    >
      <YourApp />
    </CreemProvider>
  );
}
```

### Create a Checkout

```tsx
import { useCreem, CreemCheckout } from 'creem-expo';

function PayButton() {
  const { checkout, isLoading } = useCreem();
  const [checkoutUrl, setCheckoutUrl] = useState('');
  const [showCheckout, setShowCheckout] = useState(false);

  const handlePay = async () => {
    const session = await checkout({
      productId: 'prod_xxxxx',
      successUrl: 'myapp://checkout/success',
      metadata: { userId: 'user_123' },
    });
    setCheckoutUrl(session.checkoutUrl);
    setShowCheckout(true);
  };

  return (
    <>
      <Button title="Subscribe" onPress={handlePay} loading={isLoading} />

      <CreemCheckout
        visible={showCheckout}
        checkoutUrl={checkoutUrl}
        onSuccess={(data) => {
          setShowCheckout(false);
          // Handle successful payment
        }}
        onCancel={() => setShowCheckout(false)}
        onError={(error) => console.error(error)}
      />
    </>
  );
}
```

### Manage Subscriptions

```tsx
import { useSubscription } from 'creem-expo';

function AccountScreen() {
  const {
    subscription,
    isLoading,
    cancel,
    openPortal,
    refresh,
  } = useSubscription('sub_xxxxx');

  return (
    <View>
      <Text>Status: {subscription?.status}</Text>
      <Text>Plan: {subscription?.product.name}</Text>

      <Button title="Open Billing Portal" onPress={openPortal} />
      <Button title="Cancel" onPress={() => cancel({ mode: 'end_of_period' })} />
    </View>
  );
}
```

---

## 🔧 SDK API Reference

### `<CreemProvider>`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `config.apiKey` | `string` | ✅ | Your Creem API key |
| `config.testMode` | `boolean` | ❌ | Use test endpoint (default: `true`) |
| `config.baseUrl` | `string` | ❌ | Custom API URL override |

### `useCreem()`

| Return | Type | Description |
|--------|------|-------------|
| `checkout(params)` | `(params) => Promise<CheckoutSession>` | Create a checkout session |
| `isLoading` | `boolean` | Loading state |
| `error` | `Error \| null` | Last error |
| `clearError()` | `() => void` | Clear the error |

### `<CreemCheckout>`

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `visible` | `boolean` | ✅ | Show/hide the WebView modal |
| `checkoutUrl` | `string` | ✅ | URL from `checkout()` response |
| `onSuccess` | `(data) => void` | ❌ | Success callback |
| `onCancel` | `() => void` | ❌ | User dismissed modal |
| `onError` | `(error) => void` | ❌ | Error callback |
| `renderLoading` | `() => ReactNode` | ❌ | Custom loading indicator |

### `useSubscription(subscriptionId)`

| Return | Type | Description |
|--------|------|-------------|
| `subscription` | `Subscription \| null` | Current subscription data |
| `isLoading` | `boolean` | Loading state |
| `error` | `Error \| null` | Last error |
| `refresh()` | `() => Promise<void>` | Refresh subscription data |
| `cancel(params?)` | `(params?) => Promise<void>` | Cancel subscription |
| `openPortal()` | `() => Promise<void>` | Open billing portal in browser |

---

## 🎭 Demo Mode

The demo app works **without any API keys**. When no `EXPO_PUBLIC_CREEM_API_KEY` is set:

- ✅ All checkout flows are simulated
- ✅ Subscription state is managed in-memory
- ✅ A demo banner is shown for clarity
- ✅ All UI interactions work identically to production

This makes it perfect for:
- **Evaluators**: See the full flow without setup
- **Developers**: Prototype UI before connecting a real backend
- **Demos**: Show stakeholders how payments will work

---

## 📋 Deep Link Configuration

### `app.json` (Expo)

```json
{
  "expo": {
    "scheme": "myapp",
    "ios": {
      "bundleIdentifier": "com.yourapp"
    },
    "android": {
      "package": "com.yourapp",
      "intentFilters": [
        {
          "action": "VIEW",
          "data": [{ "scheme": "myapp" }],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}
```

### Success URL Format

```
myapp://checkout/success
```

The `CreemCheckout` component automatically intercepts this deep link redirect and fires the `onSuccess` callback.

---

## 🧪 Test Cards

When using Creem test mode:

| Card Number | Result |
|-------------|--------|
| `4242 4242 4242 4242` | ✅ Success |
| `4000 0000 0000 0002` | ❌ Declined |
| `4000 0000 0000 9995` | ❌ Insufficient Funds |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────┐
│           Expo/React Native App         │
│                                         │
│  ┌───────────┐  ┌───────────────────┐   │
│  │ creem-expo│  │   Your App UI     │   │
│  │   SDK     │  │   (Screens)       │   │
│  └─────┬─────┘  └────────┬──────────┘   │
│        │                 │              │
│  ┌─────▼─────────────────▼──────────┐   │
│  │     CreemProvider (Context)      │   │
│  │  - API key management            │   │
│  │  - Checkout state machine        │   │
│  │  - Subscription cache            │   │
│  └─────┬────────────────────────────┘   │
│        │                                │
│  ┌─────▼──────────┐ ┌────────────────┐  │
│  │ CreemCheckout   │ │ Deep Link      │  │
│  │ (WebView Modal) │ │ Handler        │  │
│  └────────────────┘ └────────────────┘  │
└──────────────┬──────────────────────────┘
               │ HTTPS
┌──────────────▼──────────────────────────┐
│          Creem API (REST)               │
│  POST /checkouts                        │
│  GET  /subscriptions                    │
│  POST /subscriptions/cancel             │
│  POST /customers/billing-links          │
│  Base: https://test-api.creem.io/v1     │
└─────────────────────────────────────────┘
```

---

## 📄 License

MIT © [Your Name](https://github.com/YOUR_USERNAME)

Built with ❤️ for [Creem](https://creem.io) Scoops 🍦
