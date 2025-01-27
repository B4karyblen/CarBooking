/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

const tintColorLight = '#0a7ea4';
const tintColorDark = '#fff';

export const Colors = {
  primary: tintColorLight,
  primaryLight: '#e6f3f7', // Lighter version of primary color
  background: '#fff',
  white: '#fff',
  text: '#11181C',  // Using light theme text color as default
  textSecondary: '#687076',  // Gray color used for secondary text
  gray: '#687076',  // Using the icon color as our gray
  error: '#dc2626',  // Adding error color (red)
  errorLight: '#fee2e2', // Light version of error color for backgrounds
  success: '#22c55e',  // Success color (green)
  successLight: '#dcfce7', // Light version of success color for backgrounds
  warning: '#f59e0b',  // Amber/yellow warning color
  warningLight: '#fef3c7', // Light version of warning color for backgrounds
  border: 'rgba(0, 0, 0, 0.08)', // Adding border color at root level
  black: '#000000',  // Pure black color
  light: {
    text: '#11181C',
    background: '#fff',
    tint: tintColorLight,
    icon: '#687076',
    tabIconDefault: '#687076',
    tabIconSelected: tintColorLight,
    error: '#dc2626',
    errorLight: '#fee2e2',
    success: '#22c55e',  // Success color (green)
    successLight: '#dcfce7', // Light version of success color for backgrounds
    warning: '#f59e0b',  // Amber/yellow warning color
    warningLight: '#fef3c7', // Light version of warning color for backgrounds
    border: 'rgba(0, 0, 0, 0.08)',
    textSecondary: '#687076',  // Gray color used for secondary text
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: tintColorDark,
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    error: '#ef4444',
    errorLight: '#450a0a',
    success: '#22c55e',  // Success color (green)
    successLight: '#dcfce7', // Light version of success color for backgrounds
    warning: '#f59e0b',  // Amber/yellow warning color
    warningLight: '#fef3c7', // Light version of warning color for backgrounds
    border: 'rgba(255, 255, 255, 0.08)',
    textSecondary: '#9BA1A6',  // Gray color used for secondary text in dark mode
  },
};
