import { ViewStyle, TextStyle, ColorValue } from 'react-native';

export interface ColorVariant {
  light: ColorValue;
  main: ColorValue;
  dark: ColorValue;
  gradient: [ColorValue, ColorValue];
  alpha: {
    5: ColorValue;
    10: ColorValue;
    20: ColorValue;
    30: ColorValue;
    40: ColorValue;
    50: ColorValue;
    60: ColorValue;
    70: ColorValue;
    80: ColorValue;
    90: ColorValue;
  };
}

export interface ThemeColors {
  primary: ColorVariant;
  secondary: ColorVariant;
  success: ColorVariant;
  warning: ColorVariant;
  error: ColorVariant;
  info: ColorVariant;
  background: {
    primary: ColorValue;
    secondary: ColorValue;
    tertiary: ColorValue;
    disabled: ColorValue;
    glass: ColorValue;
  };
  text: {
    primary: ColorValue;
    secondary: ColorValue;
    tertiary: ColorValue;
    disabled: ColorValue;
    inverse: ColorValue;
  };
  border: {
    light: ColorValue;
    main: ColorValue;
    dark: ColorValue;
    disabled: ColorValue;
  };
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export interface SpringConfig {
  mass: number;
  damping: number;
  stiffness: number;
  overshootClamping: boolean;
  restDisplacementThreshold: number;
  restSpeedThreshold: number;
}

export interface TimingConfig {
  duration: number;
  easing: (value: number) => number;
}

export interface ThemeAnimation {
  spring: SpringConfig;
  timing: TimingConfig;
}

export interface ShadowConfig {
  shadowColor: ColorValue;
  shadowOffset: {
    width: number;
    height: number;
  };
  shadowOpacity: number;
  shadowRadius: number;
  elevation?: number;
}

export interface ThemeShadow {
  sm: ShadowConfig;
  md: ShadowConfig;
  lg: ShadowConfig;
}

export interface ThemeTypography {
  h1: TextStyle;
  h2: TextStyle;
  h3: TextStyle;
  body: TextStyle;
  caption: TextStyle;
  button: TextStyle;
  small: TextStyle;
}

export interface Theme {
  colors: ThemeColors;
  spacing: ThemeSpacing;
  typography: ThemeTypography;
  shadows: ThemeShadow;
  animations: ThemeAnimation;
}
