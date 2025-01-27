import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { theme } from '@/theme';

interface ScreenTransitionProps {
  children: React.ReactNode;
  active: boolean;
  type?: 'slide' | 'fade' | 'scale';
  direction?: 'left' | 'right' | 'up' | 'down';
}

export function ScreenTransition({
  children,
  active,
  type = 'slide',
  direction = 'right',
}: ScreenTransitionProps) {
  const { width, height } = useWindowDimensions();

  const getInitialPosition = () => {
    switch (direction) {
      case 'left':
        return -width;
      case 'right':
        return width;
      case 'up':
        return -height;
      case 'down':
        return height;
      default:
        return width;
    }
  };

  const animatedStyle = useAnimatedStyle(() => {
    const position = getInitialPosition();

    switch (type) {
      case 'slide':
        return {
          transform: [
            {
              translateX:
                direction === 'left' || direction === 'right'
                  ? withSpring(active ? 0 : position, theme.animations.spring)
                  : 0,
            },
            {
              translateY:
                direction === 'up' || direction === 'down'
                  ? withSpring(active ? 0 : position, theme.animations.spring)
                  : 0,
            },
          ],
        };
      case 'fade':
        return {
          opacity: withTiming(active ? 1 : 0, {
            duration: 300,
          }),
        };
      case 'scale':
        return {
          transform: [
            {
              scale: withSpring(active ? 1 : 0.8, theme.animations.spring),
            },
          ],
          opacity: withTiming(active ? 1 : 0, {
            duration: 300,
          }),
        };
      default:
        return {};
    }
  });

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
});
