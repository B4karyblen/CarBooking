import {
  withRepeat,
  withTiming,
  withSequence,
  withDelay,
  SharedValue,
} from 'react-native-reanimated';
import { LOADING_STATE_CONFIG } from './config';

export const createShimmerAnimation = (value: SharedValue<number>) => {
  'worklet';
  value.value = withRepeat(
    withTiming(1, {
      duration: LOADING_STATE_CONFIG.animation.duration,
    }),
    -1,
    true
  );
};

export const createSpinnerAnimation = (value: SharedValue<string>) => {
  'worklet';
  value.value = withRepeat(
    withTiming('360deg', {
      duration: LOADING_STATE_CONFIG.animation.duration,
    }),
    -1,
    false
  );
};

export const createDotAnimation = (
  value: SharedValue<number>,
  index: number
) => {
  'worklet';
  value.value = withRepeat(
    withSequence(
      withDelay(
        index * LOADING_STATE_CONFIG.animation.dotDelay,
        withTiming(LOADING_STATE_CONFIG.animation.dotScale, {
          duration: LOADING_STATE_CONFIG.animation.duration / 2,
        })
      ),
      withTiming(1, {
        duration: LOADING_STATE_CONFIG.animation.duration / 2,
      })
    ),
    -1,
    true
  );
};
