/**
 * Design System — Colors & Theme
 */

export const Colors = {
  // Backgrounds
  bg: {
    primary: '#0F0F23',
    secondary: '#1A1A2E',
    tertiary: '#16213E',
    card: '#1E1E3A',
    elevated: '#252547',
  },

  // Text
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0C0',
    tertiary: '#6B6B8D',
    accent: '#A29BFE',
    success: '#00D2A0',
    error: '#FF6B6B',
    warning: '#FECA57',
  },

  // Brand / Accent
  accent: {
    primary: '#6C5CE7',
    secondary: '#A29BFE',
    gradient: ['#6C5CE7', '#A29BFE'] as [string, string],
  },

  // Borders
  border: {
    subtle: 'rgba(255,255,255,0.06)',
    default: 'rgba(255,255,255,0.1)',
    accent: 'rgba(108,92,231,0.3)',
  },

  // Status
  status: {
    active: '#00D2A0',
    inactive: '#FF6B6B',
    pending: '#FECA57',
    trial: '#74B9FF',
  },

  // Overlay
  overlay: 'rgba(0,0,0,0.6)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 999,
};
