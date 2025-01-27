import React from 'react';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
} from 'react-native-reanimated';

interface ScreenTransitionProps {
  children: React.ReactNode;
  index?: number;
}

export const ScreenTransition: React.FC<ScreenTransitionProps> = ({
  children,
  index = 0,
}) => {
  return (
    <Animated.View
      entering={FadeIn.delay(50 * index).springify()}
      exiting={FadeOut}
      style={{ flex: 1 }}
    >
      {children}
    </Animated.View>
  );
};

export const SlideTransition: React.FC<ScreenTransitionProps> = ({
  children,
  index = 0,
}) => {
  return (
    <Animated.View
      entering={SlideInRight.delay(50 * index).springify()}
      exiting={SlideOutLeft}
      style={{ flex: 1 }}
    >
      {children}
    </Animated.View>
  );
};
