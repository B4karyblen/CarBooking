import { useCallback, useEffect } from 'react';
import {
  SharedValue,
  withSpring,
  WithSpringConfig,
  withTiming,
  WithTimingConfig,
  cancelAnimation,
} from 'react-native-reanimated';
import { theme } from '@/theme';

type AnimationType = 'spring' | 'timing';

type SpringConfigKeys = 'mass' | 'damping' | 'stiffness' | 'overshootClamping' | 'restDisplacementThreshold' | 'restSpeedThreshold';

interface UseSharedAnimationOptions {
  type?: AnimationType;
  springConfig?: Partial<WithSpringConfig>;
  timingConfig?: Partial<WithTimingConfig>;
  initialValue?: number;
}

export function useSharedAnimation(
  sharedValue: SharedValue<number>,
  options: UseSharedAnimationOptions = {}
) {
  const {
    type = 'spring',
    springConfig,
    timingConfig,
    initialValue = 0,
  } = options;

  useEffect(() => {
    sharedValue.value = initialValue;

    return () => {
      cancelAnimation(sharedValue);
    };
  }, [initialValue, sharedValue]);

  const animate = useCallback(
    (toValue: number, callback?: () => void) => {
      'worklet';
      if (type === 'spring') {
        const baseConfig = {
          damping: theme.animations.spring.damping,
          mass: theme.animations.spring.mass,
          stiffness: theme.animations.spring.stiffness,
          overshootClamping: theme.animations.spring.overshootClamping,
          restDisplacementThreshold: theme.animations.spring.restDisplacementThreshold,
          restSpeedThreshold: theme.animations.spring.restSpeedThreshold,
        } satisfies Required<Pick<WithSpringConfig, SpringConfigKeys>>;

        const config = {
          ...baseConfig,
          ...(springConfig || {}),
        } as WithSpringConfig;

        sharedValue.value = withSpring(toValue, config, callback);
      } else {
        const baseConfig = {
          duration: theme.animations.timing.duration,
          easing: theme.animations.timing.easing,
        } satisfies Required<Pick<WithTimingConfig, 'duration' | 'easing'>>;

        const config = {
          ...baseConfig,
          ...(timingConfig || {}),
        } as WithTimingConfig;

        sharedValue.value = withTiming(toValue, config, callback);
      }
    },
    [type, springConfig, timingConfig, sharedValue]
  );

  const reset = useCallback(() => {
    'worklet';
    cancelAnimation(sharedValue);
    sharedValue.value = initialValue;
  }, [initialValue, sharedValue]);

  return {
    animate,
    reset,
    value: sharedValue,
  };
}
