import React, { useCallback } from 'react';
import { ViewStyle } from 'react-native';
import {
  GestureHandlerRootView as RNGestureHandlerRootView,
  PanGestureHandler,
  PanGestureHandlerGestureEvent,
  PanGestureHandlerProps,
} from 'react-native-gesture-handler';
import {
  useAnimatedGestureHandler,
  useSharedValue,
  withSpring,
  runOnJS,
  cancelAnimation,
} from 'react-native-reanimated';
import { theme } from '@/theme';

type GestureContext = {
  startX: number;
  startY: number;
};

interface UseGestureHandlerProps {
  onSwipe?: (direction: 'left' | 'right' | 'up' | 'down') => void;
  threshold?: number;
  enabled?: boolean;
  springConfig?: typeof theme.animations.spring;
}

export function useGestureHandler({
  onSwipe,
  threshold = 100,
  enabled = true,
  springConfig = theme.animations.spring,
}: UseGestureHandlerProps = {}) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  const resetPosition = useCallback(() => {
    'worklet';
    translateX.value = withSpring(0, springConfig);
    translateY.value = withSpring(0, springConfig);
  }, [springConfig]);

  const handleGesture = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    GestureContext
  >({
    onStart: (_, context) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
      translateY.value = context.startY + event.translationY;
    },
    onEnd: (event) => {
      const xAbs = Math.abs(event.translationX);
      const yAbs = Math.abs(event.translationY);

      if (xAbs < threshold && yAbs < threshold) {
        resetPosition();
        return;
      }

      if (xAbs > yAbs) {
        if (event.translationX > 0) {
          onSwipe && runOnJS(onSwipe)('right');
        } else {
          onSwipe && runOnJS(onSwipe)('left');
        }
      } else {
        if (event.translationY > 0) {
          onSwipe && runOnJS(onSwipe)('down');
        } else {
          onSwipe && runOnJS(onSwipe)('up');
        }
      }

      resetPosition();
    },
    onCancel: resetPosition,
    onFail: resetPosition,
  });

  const gestureHandler = useCallback(
    (children: React.ReactNode) => {
      if (!enabled) return children;
  
      const rootViewStyle: ViewStyle = { flex: 1 };
      const gestureProps: Partial<PanGestureHandlerProps> = {
        onGestureEvent: handleGesture,
        enabled: enabled,
        activeOffsetX: [-10, 10],
        activeOffsetY: [-10, 10],
        failOffsetX: [-threshold, threshold],
        failOffsetY: [-threshold, threshold],
      };
  
      return React.createElement(
        RNGestureHandlerRootView,
        { style: rootViewStyle },
        React.createElement(
          PanGestureHandler,
          gestureProps,
          children
        )
      );
    },
    [enabled, handleGesture, threshold]
  );
}

// Gesture presets for common interactions
export const gesturePresets = {
  swipe: {
    threshold: 100,
  },
  drag: {
    threshold: 50,
  },
  pan: {
    threshold: 20,
  },
} as const;
