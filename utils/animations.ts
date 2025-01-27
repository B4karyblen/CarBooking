import { Easing } from 'react-native-reanimated';

export const SPRING_CONFIG = {
  damping: 15,
  mass: 1,
  stiffness: 200,
};

export const TRANSITION_CONFIG = {
  duration: 500,
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
};

export const CARD_CONFIG = {
  perspective: 1000,
  rotateX: 10,
  rotateY: 10,
  translateZ: 50,
};

export const FLOATING_CONFIG = {
  duration: 2000,
  amplitude: 5,
  easing: Easing.inOut(Easing.ease),
};
