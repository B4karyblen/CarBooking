import React from 'react';
import { View, StyleSheet, ViewStyle, DimensionValue } from 'react-native';
import Animated, {
  SharedValue,
  AnimatedStyle,
  useAnimatedStyle,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { createLoadingStateStyles } from './styles';
import { LOADING_STATE_CONFIG } from './config';

const shimmerGradientColors = [
  'transparent',
  `rgba(255, 255, 255, ${LOADING_STATE_CONFIG.style.glassOpacity * 2})`,
  'transparent',
] as const;

interface SkeletonProps {
  width: DimensionValue;
  height: DimensionValue;
  borderRadius: number;
  glassmorphism: boolean;
  shimmerValue: SharedValue<number>;
  color: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width,
  height,
  borderRadius,
  glassmorphism,
  shimmerValue,
  color,
}) => {
  const styles = createLoadingStateStyles();
  const skeletonStyle: ViewStyle = {
    width: width ?? LOADING_STATE_CONFIG.style.baseSize,
    height: height ?? LOADING_STATE_CONFIG.style.baseSize,
    borderRadius,
    backgroundColor: color,
    overflow: 'hidden' as const,
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimmerValue.value }],
  })) as AnimatedStyle<ViewStyle>;

  return (
    <View style={[styles.container, skeletonStyle]}>
      {glassmorphism && (
        <BlurView
          intensity={LOADING_STATE_CONFIG.style.blurIntensity}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      )}
      <Animated.View style={[styles.shimmer, animatedStyle]}>
        <LinearGradient
          colors={shimmerGradientColors}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </View>
  );
};

interface SpinnerProps {
  size: number;
  color: string;
  rotateValue: SharedValue<string>;
}

export const Spinner: React.FC<SpinnerProps> = ({ size, color, rotateValue }) => {
  const styles = createLoadingStateStyles();
  const spinnerBaseStyle: ViewStyle = {
    width: size,
    height: size,
    borderColor: color,
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: rotateValue.value }],
  })) as AnimatedStyle<ViewStyle>;

  return (
    <Animated.View
      style={[styles.spinner, spinnerBaseStyle, animatedStyle]}
    />
  );
};

interface DotsProps {
  size: number;
  color: string;
  scaleValues: SharedValue<number>[];
}

export const Dots: React.FC<DotsProps> = ({ size, color, scaleValues }) => {
  const styles = createLoadingStateStyles();
  const dotBaseStyle: ViewStyle = {
    width: size / 3,
    height: size / 3,
    backgroundColor: color,
    marginHorizontal: size / 12,
  };

  return (
    <View style={styles.container}>
      {[0, 1, 2].map((index) => {
        const animatedStyle = useAnimatedStyle(() => ({
          transform: [{ scale: scaleValues[index].value }],
        })) as AnimatedStyle<ViewStyle>;

        return (
          <Animated.View
            key={index}
            style={[styles.dot, dotBaseStyle, animatedStyle]}
          />
        );
      })}
    </View>
  );
};
