import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  StyleProp,
  Platform,
  Pressable,
  processColor,
  ColorValue,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolateColor,
  useSharedValue,
} from 'react-native-reanimated';
import { useThemeColor } from '@/hooks/useThemeColor';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type CardVariant = 'elevated' | 'outlined' | 'glass' | 'gradient';

interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  glassmorphism?: boolean;
  interactive?: boolean;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export function Card({
  children,
  variant = 'elevated',
  style,
  onPress,
  disabled = false,
  isLoading = false,
  glassmorphism = true,
  interactive = false,
}: CardProps) {
  const pressed = useSharedValue(0);
  const scale = useSharedValue(1);

  const backgroundColor = useThemeColor('background', { variant: 'secondary' });
  const primaryColor = useThemeColor('primary', { variant: 'main' });

  const backgroundColorString = useMemo(() => toColorString(backgroundColor), [backgroundColor]);
  const primaryColorString = useMemo(() => toColorString(primaryColor), [primaryColor]);

  const handlePressIn = () => {
    if (interactive && !disabled && !isLoading) {
      pressed.value = withSpring(1, {
        mass: 1,
        stiffness: 100,
        damping: 10,
      });
      scale.value = withSpring(0.98, {
        mass: 1,
        stiffness: 200,
        damping: 10,
      });
    }
  };

  const handlePressOut = () => {
    if (interactive && !disabled && !isLoading) {
      pressed.value = withSpring(0, {
        mass: 1,
        stiffness: 100,
        damping: 10,
      });
      scale.value = withSpring(1, {
        mass: 1,
        stiffness: 100,
        damping: 10,
      });
    }
  };

  const containerStyle = useAnimatedStyle(() => {
    const bgColor = interpolateColor(
      pressed.value,
      [0, 1],
      [
        variant === 'elevated' ? backgroundColorString : 'transparent',
        'rgba(255, 255, 255, 0.03)',
      ]
    );

    return {
      transform: [{ scale: scale.value }],
      backgroundColor: bgColor,
      opacity: disabled ? 0.5 : 1,
    };
  });

  const gradientStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolateColor(pressed.value, [0, 1], [1, 0.9]) as number,
    };
  });

  const renderContent = () => (
    <Animated.View style={[styles.container, containerStyle, style]}>
      {variant === 'glass' && glassmorphism && (
        <AnimatedBlurView
          intensity={12}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      )}
      {variant === 'gradient' && (
        <AnimatedLinearGradient
          colors={[
            'rgba(255, 255, 255, 0.03)',
            'rgba(255, 255, 255, 0.06)',
          ]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, gradientStyle]}
        />
      )}
      {children}
    </Animated.View>
  );

  if (interactive) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || isLoading}
        style={styles.wrapper}
      >
        {renderContent()}
      </AnimatedPressable>
    );
  }

  return renderContent();
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  container: {
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
});
