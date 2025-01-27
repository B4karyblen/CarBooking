import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withDelay,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { COLORS } from '@/constants/theme';
import { ANIMATION_CONFIGS } from '@/utils/theme';

interface SuccessAnimationProps {
  size?: number;
  color?: string;
  onAnimationComplete?: () => void;
}

export const SuccessAnimation: React.FC<SuccessAnimationProps> = ({
  size = 120,
  color = COLORS.primary,
  onAnimationComplete,
}) => {
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);
  const checkScale = useSharedValue(0);
  const rotation = useSharedValue(0);

  React.useEffect(() => {
    const startAnimation = async () => {
      // Initial haptic feedback
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      // Circle animation
      scale.value = withSequence(
        withSpring(1.2, { ...ANIMATION_CONFIGS.spring, stiffness: 60 }),
        withSpring(1, ANIMATION_CONFIGS.spring)
      );
      opacity.value = withTiming(1, { duration: 300 });

      // Rotation animation
      rotation.value = withSequence(
        withTiming(1, { duration: 400, easing: Easing.bezier(0.25, 0.1, 0.25, 1) }),
        withTiming(0.95, { duration: 200 })
      );

      // Check mark animation
      checkScale.value = withDelay(
        400,
        withSpring(1, {
          ...ANIMATION_CONFIGS.spring,
          stiffness: 60,
        }, () => {
          if (onAnimationComplete) {
            runOnJS(onAnimationComplete)();
          }
        })
      );
    };

    startAnimation();
  }, []);

  const circleStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value * 360}deg` },
    ],
    opacity: opacity.value,
  }));

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
    opacity: checkScale.value,
  }));

  return (
    <Animated.View style={[styles.container, { width: size, height: size }]}>
      <Animated.View
        style={[
          styles.circle,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color,
          },
          circleStyle,
        ]}
      />
      <Animated.View style={[styles.checkContainer, checkStyle]}>
        <Ionicons name="checkmark" size={size * 0.6} color={color} />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    borderWidth: 4,
  },
  checkContainer: {
    position: 'absolute',
  },
});
