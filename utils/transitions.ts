import { SharedTransition, withSpring } from 'react-native-reanimated';

export const createSharedTransition = () => {
  return SharedTransition.custom((values) => {
    'worklet';
    return {
      height: withSpring(values.targetHeight),
      width: withSpring(values.targetWidth),
      originX: withSpring(values.targetOriginX),
      originY: withSpring(values.targetOriginY),
    };
  });
};

export const springConfig = {
  mass: 1,
  stiffness: 150,
  damping: 15,
};
