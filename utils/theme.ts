import { Dimensions, Platform } from 'react-native';
import { COLORS } from '@/constants/theme';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
  radius: 12,
};

export const TYPOGRAPHY = {
  h1: {
    fontSize: 32,
    lineHeight: 40,
    fontFamily: 'Poppins_700Bold',
  },
  h2: {
    fontSize: 24,
    lineHeight: 32,
    fontFamily: 'Poppins_600SemiBold',
  },
  h3: {
    fontSize: 20,
    lineHeight: 28,
    fontFamily: 'Poppins_600SemiBold',
  },
  body1: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: 'Poppins_400Regular',
  },
  body2: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'Poppins_400Regular',
  },
  caption: {
    fontSize: 12,
    lineHeight: 16,
    fontFamily: 'Poppins_400Regular',
  },
};

export const SHADOWS = {
  sm: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
    },
    android: {
      elevation: 2,
    },
  }),
  md: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.15,
      shadowRadius: 4,
    },
    android: {
      elevation: 4,
    },
  }),
  lg: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
    },
    android: {
      elevation: 8,
    },
  }),
};

export const CARD_STYLES = {
  base: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.md,
    ...SHADOWS.md,
  },
};

export const ANIMATION_CONFIGS = {
  spring: {
    damping: 20,
    stiffness: 90,
  },
  timing: {
    duration: 250,
  },
};
