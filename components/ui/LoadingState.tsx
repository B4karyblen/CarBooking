import React, { useMemo } from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  StyleProp,
  processColor,
  ColorValue,
  DimensionValue,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withRepeat,
  withTiming,
  useSharedValue,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Text } from './Text';

interface LoadingStateProps {
  type?: 'skeleton' | 'spinner' | 'dots';
  size?: number;
  color?: ColorValue;
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export const LoadingState = React.memo(({
  type = 'skeleton',
  size = 40,
  color,
  width = '100%',
  height = 40,
  borderRadius = 12,
  style,
}: LoadingStateProps) => {
  const shimmerValue = useSharedValue(0);
  const primaryColor = useThemeColor('primary', { variant: 'main' });
  const colorString = useMemo(() => toColorString(color || primaryColor), [color, primaryColor]);

  React.useEffect(() => {
    shimmerValue.value = withRepeat(
      withTiming(1, { 
        duration: 1500,
        easing: Easing.linear 
      }),
      -1,
      true
    );
  }, []);

  const spinnerStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          rotate: `${shimmerValue.value * 360}deg`,
        },
      ],
    };
  });

  const shimmerStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      shimmerValue.value,
      [0, 1],
      [width as number, width as number]
    );

    return {
      transform: [{ translateX }],
    };
  });

  const dotStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      shimmerValue.value,
      [0, 0.5, 1],
      [1, 1.2, 1]
    );

    return {
      transform: [{ scale }],
    };
  });

  if (type === 'skeleton') {
    return (
      <View
        style={[
          styles.skeleton,
          {
            width,
            height,
            borderRadius,
            backgroundColor: `${colorString}20`,
          },
          style,
        ]}
      >
        <Animated.View
          style={[
            styles.shimmer,
            {
              backgroundColor: `${colorString}40`,
            },
            shimmerStyle,
          ]}
        />
      </View>
    );
  }

  if (type === 'spinner') {
    return (
      <View style={[styles.container, { width: size, height: size }]}>
        <Animated.View 
          style={[
            styles.spinner, 
            { 
              borderColor: colorString,
              width: size,
              height: size,
              borderRadius: size / 2,
            }, 
            spinnerStyle
          ]} 
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, style]}>
      {[0, 1, 2].map((index) => (
        <Animated.View
          key={index}
          style={[
            styles.dot,
            {
              backgroundColor: colorString,
              marginHorizontal: size / 8,
              width: size / 3,
              height: size / 3,
              borderRadius: size / 6,
            },
            dotStyle,
          ]}
        />
      ))}
    </View>
  );
});

LoadingState.displayName = 'LoadingState';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skeleton: {
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  spinner: {
    borderWidth: 3,
    borderTopColor: 'transparent',
  },
  dot: {
    opacity: 0.6,
  },
});
