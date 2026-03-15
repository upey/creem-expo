/**
 * CreemCheckout — WebView Checkout Modal
 *
 * Renders a full-screen modal with a WebView that loads the Creem checkout page.
 * Detects success/cancel via URL navigation and deep link callbacks.
 */

import React, { useState, useCallback, useRef } from 'react';
import {
  Modal,
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  StatusBar,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
import type { WebViewNavigation } from 'react-native-webview';
import type { CreemCheckoutProps } from './types';

const CREEM_DOMAINS = ['creem.io', 'test-api.creem.io', 'api.creem.io'];

export function CreemCheckout({
  visible,
  checkoutUrl,
  onSuccess,
  onCancel,
  onError,
  renderLoading,
}: CreemCheckoutProps) {
  const [isPageLoading, setIsPageLoading] = useState(true);
  const webViewRef = useRef<WebView>(null);

  const handleNavigationStateChange = useCallback(
    (navState: WebViewNavigation) => {
      const { url } = navState;

      // Detect success redirect — the Creem checkout redirects to the success_url
      // which is typically a deep link like myapp://checkout/success
      if (url && !CREEM_DOMAINS.some((domain) => url.includes(domain))) {
        // If the URL is not a Creem domain, it's a redirect to the success/cancel URL
        if (url.includes('success') || url.includes('status=successful')) {
          onSuccess?.({ url });
        }
      }
    },
    [onSuccess],
  );

  const handleShouldStartLoadWithRequest = useCallback(
    (request: { url: string }) => {
      const { url } = request;
      
      // Intercept deep link redirects (e.g., myapp://checkout/success)
      if (url.startsWith('exp://') || url.startsWith('exps://') || 
          (!url.startsWith('http://') && !url.startsWith('https://') && url.includes('://'))) {
        onSuccess?.({ url });
        return false; // Prevent WebView from loading the deep link
      }

      return true;
    },
    [onSuccess],
  );

  const handleError = useCallback(
    (syntheticEvent: { nativeEvent: { description: string; code: number } }) => {
      const { description, code } = syntheticEvent.nativeEvent;
      // Ignore about:blank and deep link errors
      if (code === -1 || description?.includes('net::ERR_UNKNOWN_URL_SCHEME')) {
        return;
      }
      onError?.(new Error(`WebView error: ${description} (code: ${code})`));
    },
    [onError],
  );

  const handleClose = useCallback(() => {
    onCancel?.();
  }, [onCancel]);

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" />

        {/* Header Bar */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.secureIndicator}>
              <Text style={styles.lockIcon}>🔒</Text>
              <Text style={styles.secureText}>Secure Checkout</Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={handleClose}
            style={styles.closeButton}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          >
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* WebView */}
        <View style={styles.webviewContainer}>
          {isPageLoading && (
            <View style={styles.loadingOverlay}>
              {renderLoading ? (
                renderLoading()
              ) : (
                <View style={styles.loadingContent}>
                  <ActivityIndicator size="large" color="#6C5CE7" />
                  <Text style={styles.loadingText}>Loading payment page...</Text>
                </View>
              )}
            </View>
          )}
          <WebView
            ref={webViewRef}
            source={{ uri: checkoutUrl }}
            style={styles.webview}
            onNavigationStateChange={handleNavigationStateChange}
            onShouldStartLoadWithRequest={handleShouldStartLoadWithRequest}
            onLoadStart={() => setIsPageLoading(true)}
            onLoadEnd={() => setIsPageLoading(false)}
            onError={handleError}
            javaScriptEnabled
            domStorageEnabled
            thirdPartyCookiesEnabled
            sharedCookiesEnabled
            startInLoadingState={false}
            originWhitelist={['*']}
            mixedContentMode="compatibility"
            allowsInlineMediaPlayback
            userAgent={
              Platform.OS === 'android'
                ? 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36'
                : undefined
            }
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F23',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  secureIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(108,92,231,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  lockIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  secureText: {
    color: '#A29BFE',
    fontSize: 12,
    fontWeight: '600',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  webviewContainer: {
    flex: 1,
    position: 'relative',
  },
  webview: {
    flex: 1,
    backgroundColor: '#0F0F23',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0F0F23',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  loadingContent: {
    alignItems: 'center',
    gap: 16,
  },
  loadingText: {
    color: '#A29BFE',
    fontSize: 14,
    fontWeight: '500',
  },
});
