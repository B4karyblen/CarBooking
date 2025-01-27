import { DimensionValue, ColorValue } from 'react-native';

export type LoadingType = 'skeleton' | 'spinner' | 'dots';

export interface LoadingStateProps {
  /** Type of loading animation to display */
  type?: LoadingType;
  /** Size of the loading indicator (for spinner and dots) */
  size?: number;
  /** Color of the loading indicator */
  color?: ColorValue;
  /** Width of the skeleton loader */
  width?: DimensionValue;
  /** Height of the skeleton loader */
  height?: DimensionValue;
  /** Border radius of the skeleton loader */
  borderRadius?: number;
  /** Whether to apply glass morphism effect */
  glassmorphism?: boolean;
}

export interface AnimationConfig {
  /** Duration of the shimmer animation in milliseconds */
  duration: number;
  /** Delay between dot animations in milliseconds */
  dotDelay: number;
  /** Maximum scale factor for dot animation */
  dotScale: number;
}

export interface StyleConfig {
  /** Base size for spacing calculations */
  baseSize: number;
  /** Base border radius */
  baseBorderRadius: number;
  /** Base opacity for glass morphism */
  glassOpacity: number;
  /** Base intensity for blur effect */
  blurIntensity: number;
}
