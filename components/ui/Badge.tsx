import React, { useMemo } from 'react';
import { StyleSheet, View, StyleProp, ViewStyle, Platform, ColorValue, processColor } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated from 'react-native-reanimated';
import { theme } from '@/theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Text } from './Text';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

type BadgeVariant = 'solid' | 'outline' | 'glass' | 'gradient';
type BadgeSize = 'sm' | 'md' | 'lg';
type BadgeStatus = 'info' | 'success' | 'warning' | 'error';

interface BadgeProps {
  children?: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  status?: BadgeStatus;
  style?: StyleProp<ViewStyle>;
  glassmorphism?: boolean;
  dot?: boolean;
  numberOfLines?: number;
  accessibilityLabel?: string;
}

export const Badge = React.memo(({
  children,
  variant = 'solid',
  size = 'md',
  status = 'info',
  style,
  glassmorphism = true,
  dot = false,
  numberOfLines = 1,
  accessibilityLabel,
}: BadgeProps) => {
  const getStatusColor = useMemo(() => {
    switch (status) {
      case 'success':
        return useThemeColor('success', { variant: 'main' });
      case 'warning':
        return useThemeColor('warning', { variant: 'main' });
      case 'error':
        return useThemeColor('error', { variant: 'main' });
      default:
        return useThemeColor('primary', { variant: 'main' });
    }
  }, [status]);

  const statusColorString = useMemo(() => toColorString(getStatusColor), [getStatusColor]);

  const sizeStyles = useMemo(() => {
    switch (size) {
      case 'sm':
        return { height: 20, paddingHorizontal: 8 };
      case 'lg':
        return { height: 28, paddingHorizontal: 12 };
      default:
        return { height: 24, paddingHorizontal: 10 };
    }
  }, [size]);

  const baseStyle = useMemo(() => [
    styles.container,
    sizeStyles,
    variant === 'outline' && {
      borderWidth: 1.5,
      borderColor: statusColorString,
    },
    variant === 'solid' && {
      backgroundColor: statusColorString,
    },
    style,
  ], [variant, statusColorString, sizeStyles, style]);

  const textColor = useMemo(() => 
    variant === 'outline' ? statusColorString : theme.colors.text.primary,
  [variant, statusColorString]);

  const fontSize = useMemo(() => 
    size === 'sm' ? 12 : size === 'lg' ? 16 : 14,
  [size]);

  const renderBackground = () => {
    if (variant === 'glass' && glassmorphism) {
      return (
        <AnimatedBlurView
          intensity={12}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      );
    }

    if (variant === 'gradient') {
      return (
        <AnimatedLinearGradient
          colors={[statusColorString, `${statusColorString}80`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      );
    }

    return null;
  };

  return (
    <View
      style={baseStyle}
      accessible
      accessibilityLabel={accessibilityLabel || (typeof children === 'string' ? children : undefined)}
      accessibilityRole="text"
    >
      {renderBackground()}
      {dot && (
        <View 
          style={[styles.dot, { backgroundColor: statusColorString }]} 
          accessibilityRole="image"
        />
      )}
      {children && (
        <Text
          style={[
            styles.text,
            {
              color: textColor,
              fontSize,
            },
          ]}
          numberOfLines={numberOfLines}
          ellipsizeMode="tail"
        >
          {children}
        </Text>
      )}
    </View>
  );
});

Badge.displayName = 'Badge';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  text: {
    fontWeight: '500',
    textAlign: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: theme.spacing.xs,
  },
});
