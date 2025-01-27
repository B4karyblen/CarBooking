import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

/**
 * A safe wrapper for haptic feedback that only triggers on iOS and Android
 */
export const selection = async () => {
  if (Platform.OS !== 'web') {
    await Haptics.selectionAsync();
  }
};

export const notification = async (type: 'success' | 'warning' | 'error' = 'success') => {
  if (Platform.OS !== 'web') {
    await Haptics.notificationAsync(
      type === 'success'
        ? Haptics.NotificationFeedbackType.Success
        : type === 'warning'
        ? Haptics.NotificationFeedbackType.Warning
        : Haptics.NotificationFeedbackType.Error
    );
  }
};

export const impact = async (style: 'light' | 'medium' | 'heavy' = 'medium') => {
  if (Platform.OS !== 'web') {
    await Haptics.impactAsync(
      style === 'light'
        ? Haptics.ImpactFeedbackStyle.Light
        : style === 'medium'
        ? Haptics.ImpactFeedbackStyle.Medium
        : Haptics.ImpactFeedbackStyle.Heavy
    );
  }
};

// Convenience methods for common haptic patterns
export const success = async () => notification('success');
export const warning = async () => notification('warning');
export const error = async () => notification('error');

// A hook that provides safe haptic feedback methods
export const useSafeHaptics = () => {
  return {
    selection,
    notification,
    impact,
    success,
    warning,
    error,
  };
};
