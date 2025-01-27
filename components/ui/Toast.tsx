import React, { useEffect } from 'react';
import { StyleSheet, Pressable } from 'react-native';
import Animated, {
  FadeInUp,
  FadeOutDown,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { ThemedText } from '../ThemedText';
import { COLORS, SIZES, SPACING } from '@/constants/theme';
import { TYPOGRAPHY } from '@/utils/theme';

type ToastProps = {
  visible: boolean;
  message: string;
  duration?: number;
  onDismiss: () => void;
};

export function Toast({ 
  visible, 
  message, 
  duration = 3000, 
  onDismiss 
}: ToastProps) {
  const scale = useSharedValue(0.8);
  
  useEffect(() => {
    if (visible) {
      scale.value = withSpring(1);
      const timeout = setTimeout(() => {
        scale.value = withTiming(0.8, {}, () => {
          runOnJS(onDismiss)();
        });
      }, duration);
      
      return () => clearTimeout(timeout);
    }
  }, [visible, duration, onDismiss]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  if (!visible) return null;

  return (
    <Animated.View 
      entering={FadeInUp}
      exiting={FadeOutDown}
      style={[styles.container, animatedStyle]}
    >
      <Pressable onPress={onDismiss}>
        <BlurView intensity={70} style={styles.content}>
          <ThemedText style={styles.message}>{message}</ThemedText>
        </BlurView>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    left: SPACING.xl,
    right: SPACING.xl,
    alignItems: 'center',
    zIndex: 1000,
  },
  content: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    borderRadius: SIZES.radius.large,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  message: {
    ...TYPOGRAPHY.body1,
    color: COLORS.background,
    textAlign: 'center',
  },
});
