/**
 * Root Layout — App shell with CreemProvider + Tab Navigation
 */

import React from 'react';
import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet } from 'react-native';
import { CreemProvider } from 'creem-expo';
import { Colors } from '../constants/theme';

// Demo Mode: use a placeholder API key
// In production, replace with your real key or load from env
const CREEM_API_KEY = process.env.EXPO_PUBLIC_CREEM_API_KEY || 'creem_test_demo_mode';
const IS_DEMO = !process.env.EXPO_PUBLIC_CREEM_API_KEY;

export const AppContext = React.createContext({ isDemo: IS_DEMO });

export default function RootLayout() {
  return (
    <AppContext.Provider value={{ isDemo: IS_DEMO }}>
      <CreemProvider config={{ apiKey: CREEM_API_KEY, testMode: true }}>
        <View style={styles.container}>
          <StatusBar style="light" />
          <Tabs
            screenOptions={{
              headerShown: false,
              tabBarStyle: styles.tabBar,
              tabBarActiveTintColor: Colors.accent.primary,
              tabBarInactiveTintColor: Colors.text.tertiary,
              tabBarLabelStyle: styles.tabBarLabel,
            }}
          >
            <Tabs.Screen
              name="index"
              options={{
                title: 'Plans',
                tabBarIcon: () => <Text style={styles.emoji}>💎</Text>,
              }}
            />
            <Tabs.Screen
              name="account"
              options={{
                title: 'Account',
                tabBarIcon: () => <Text style={styles.emoji}>👤</Text>,
              }}
            />
            {/* Hide these routes from tab bar */}
            <Tabs.Screen
              name="checkout"
              options={{ href: null }}
            />
            <Tabs.Screen
              name="success"
              options={{ href: null }}
            />
          </Tabs>
        </View>
      </CreemProvider>
    </AppContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bg.primary,
  },
  tabBar: {
    backgroundColor: Colors.bg.secondary,
    borderTopColor: Colors.border.subtle,
    borderTopWidth: StyleSheet.hairlineWidth,
    height: 60,
    paddingBottom: 6,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  emoji: {
    fontSize: 20,
  },
});
