import { Dimensions, Platform } from 'react-native';
import { Easing } from 'react-native-reanimated';
import type { Theme, ShadowConfig } from './types';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

const createAlphaColors = (baseColor: string) => ({
  5: `${baseColor}0D`,
  10: `${baseColor}1A`,
  20: `${baseColor}33`,
  30: `${baseColor}4D`,
  40: `${baseColor}66`,
  50: `${baseColor}80`,
  60: `${baseColor}99`,
  70: `${baseColor}B3`,
  80: `${baseColor}CC`,
  90: `${baseColor}E6`,
});

// Create a reusable easing function
const defaultEasing = Easing.bezier(0.25, 0.1, 0.25, 1).factory();

// Platform-specific shadow utilities
const createShadow = (
  height: number,
  opacity: number,
  radius: number,
  elevation: number
): ShadowConfig => {
  if (Platform.OS === 'android') {
    return {
      shadowColor: '#000',
      shadowOffset: { width: 0, height },
      shadowOpacity: opacity,
      shadowRadius: radius,
      elevation,
    };
  }
  return {
    shadowColor: '#000',
    shadowOffset: { width: 0, height },
    shadowOpacity: opacity,
    shadowRadius: radius,
  };
};

export const theme: Theme = {
  colors: {
    primary: {
      light: '#6366f1',
      main: '#4f46e5',
      dark: '#4338ca',
      gradient: ['#6366f1', '#4f46e5'],
      alpha: createAlphaColors('4f46e5'),
    },
    secondary: {
      light: '#f472b6',
      main: '#ec4899',
      dark: '#db2777',
      gradient: ['#f472b6', '#ec4899'],
      alpha: createAlphaColors('ec4899'),
    },
    success: {
      light: '#34d399',
      main: '#10b981',
      dark: '#059669',
      gradient: ['#34d399', '#10b981'],
      alpha: createAlphaColors('10b981'),
    },
    warning: {
      light: '#fbbf24',
      main: '#f59e0b',
      dark: '#d97706',
      gradient: ['#fbbf24', '#f59e0b'],
      alpha: createAlphaColors('f59e0b'),
    },
    error: {
      light: '#f87171',
      main: '#ef4444',
      dark: '#dc2626',
      gradient: ['#f87171', '#ef4444'],
      alpha: createAlphaColors('ef4444'),
    },
    info: {
      light: '#60a5fa',
      main: '#3b82f6',
      dark: '#2563eb',
      gradient: ['#60a5fa', '#3b82f6'],
      alpha: createAlphaColors('3b82f6'),
    },
    background: {
      primary: '#000000',
      secondary: '#18181b',
      tertiary: '#27272a',
      disabled: '#3f3f46',
      glass: 'rgba(24, 24, 27, 0.7)',
    },
    text: {
      primary: '#ffffff',
      secondary: '#a1a1aa',
      tertiary: '#52525b',
      disabled: '#71717a',
      inverse: '#000000',
    },
    border: {
      light: '#27272a',
      main: '#3f3f46',
      dark: '#52525b',
      disabled: '#18181b',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: '700',
      lineHeight: 40,
    },
    h2: {
      fontSize: 24,
      fontWeight: '700',
      lineHeight: 32,
    },
    h3: {
      fontSize: 20,
      fontWeight: '600',
      lineHeight: 28,
    },
    body: {
      fontSize: 16,
      fontWeight: '400',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      fontWeight: '400',
      lineHeight: 20,
    },
    button: {
      fontSize: 16,
      fontWeight: '600',
      lineHeight: 24,
    },
    small: {
      fontSize: 12,
      fontWeight: '400',
      lineHeight: 16,
    },
  },
  shadows: {
    sm: createShadow(1, 0.2, 1.41, 2),
    md: createShadow(2, 0.25, 3.84, 5),
    lg: createShadow(4, 0.3, 4.65, 8),
  },
  animations: {
    spring: {
      mass: 1,
      damping: 15,
      stiffness: 130,
      overshootClamping: false,
      restDisplacementThreshold: 0.001,
      restSpeedThreshold: 0.001,
    },
    timing: {
      duration: 250,
      easing: defaultEasing,
    },
  },
};
