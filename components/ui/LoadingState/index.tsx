import React, { useEffect } from 'react';
import { DimensionValue } from 'react-native';
import {
  useSharedValue,
  cancelAnimation,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { Skeleton, Spinner, Dots } from './components';
import {
  createShimmerAnimation,
  createSpinnerAnimation,
  createDotAnimation,
} from './animations';
import { LOADING_STATE_CONFIG } from './config';

type LoadingStateVariant = 'skeleton' | 'spinner' | 'dots';

interface LoadingStateProps {
  variant?: LoadingStateVariant;
  width?: DimensionValue;
  height?: DimensionValue;
  color?: string;
  glassmorphism?: boolean;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  variant = 'skeleton',
  width = LOADING_STATE_CONFIG.style.baseSize,
  height = LOADING_STATE_CONFIG.style.baseSize,
  color = 'rgba(0, 0, 0, 0.1)',
  glassmorphism = false,
}) => {
  const shimmerValue = useSharedValue(0);
  const rotateValue = useSharedValue('0deg');
  const scaleValues = [
    useSharedValue(1),
    useSharedValue(1),
    useSharedValue(1),
  ];

  useEffect(() => {
    if (variant === 'skeleton') {
      shimmerValue.value = withSpring(1);
      createShimmerAnimation(shimmerValue);
    } else if (variant === 'spinner') {
      createSpinnerAnimation(rotateValue);
    } else if (variant === 'dots') {
      scaleValues.forEach((value, index) => {
        createDotAnimation(value, index);
      });
    }

    return () => {
      cancelAnimation(shimmerValue);
      cancelAnimation(rotateValue);
      scaleValues.forEach(value => cancelAnimation(value));
    };
  }, [variant]);

  const getNumericSize = (size: DimensionValue): number => {
    if (typeof size === 'number') {
      return size;
    }
    if (typeof size === 'string') {
      const numericValue = parseFloat(size);
      return isNaN(numericValue) ? LOADING_STATE_CONFIG.style.baseSize : numericValue;
    }
    return LOADING_STATE_CONFIG.style.baseSize;
  };

  if (variant === 'skeleton') {
    return (
      <Skeleton
        width={width}
        height={height}
        borderRadius={LOADING_STATE_CONFIG.style.baseBorderRadius}
        glassmorphism={glassmorphism}
        shimmerValue={shimmerValue}
        color={color}
      />
    );
  }

  if (variant === 'spinner') {
    return (
      <Spinner
        size={getNumericSize(width)}
        color={color}
        rotateValue={rotateValue}
      />
    );
  }

  return (
    <Dots
      size={getNumericSize(width)}
      color={color}
      scaleValues={scaleValues}
    />
  );
};
