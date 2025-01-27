export const COLORS = {
  // Primary Colors
  primary: '#6366F1',    // Indigo
  primaryLight: '#818CF8', // Light Indigo
  secondary: '#EC4899',  // Pink
  accent: '#8B5CF6',    // Purple
  
  // Status Colors
  success: '#10B981',   // Emerald
  warning: '#F59E0B',   // Amber
  error: '#EF4444',     // Red
  
  // Base Colors
  white: '#FFFFFF',     // Pure white
  black: '#000000',     // Pure black
  
  // Gray Scale
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  
  // Neutral Colors
  background: '#F8FAFC', // Light slate
  surface: '#FFFFFF',    // Surface white
  card: '#FFFFFF',      // Card background
  text: '#1E293B',      // Slate
  textSecondary: '#64748B', // Light slate
  border: 'rgba(203, 213, 225, 0.3)', // Transparent slate
  shadow: '#000000',    // Shadow color

  // Dark Theme Colors
  dark: {
    background: '#0F172A', // Dark slate
    surface: '#1E293B',   // Slate
    text: '#F8FAFC',      // Light slate
    textSecondary: '#94A3B8', // Slate
    border: 'rgba(148, 163, 184, 0.2)', // Transparent slate
  },
  
  // Gradient Colors
  gradient: {
    primary: ['#6366F1', '#EC4899'],
    secondary: ['#8B5CF6', '#EC4899'],
    accent: ['#6366F1', '#8B5CF6'],
    home: ['#2563EB', '#4F46E5'], // Blue to Indigo gradient for home screen
  },
  
  // Transparent Colors
  transparent: {
    primary: 'rgba(99, 102, 241, 0.1)',
    white: 'rgba(255, 255, 255, 0.7)',
    black: 'rgba(0, 0, 0, 0.1)',
  }
} as const;

export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
} as const;

export const TYPOGRAPHY = {
  title: {
    fontSize: 32,
    fontWeight: '700' as const,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: '600' as const,
    letterSpacing: -0.25,
  },
  label: {
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
  },
  value: {
    fontSize: 18,
    fontWeight: '600' as const,
  },
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;

export const SIZES = {
  padding: 16,
  margin: 16,
  radius: {
    small: 4,
    medium: 8,
    large: 16,
    full: 9999,
  },
  icon: {
    small: 16,
    medium: 24,
    large: 32,
  },
} as const;

export const BORDER_RADIUS = {
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  round: 9999,
} as const;
