import React, { useCallback, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  View,
  ActivityIndicator,
  Platform,
  AccessibilityState,
  Pressable,
  processColor,
  ColorValue,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  useSharedValue,
  cancelAnimation,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Text } from './Text';
import { useThemeColor } from '@/hooks/useThemeColor';

type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'glass' | 'gradient';
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  onLongPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
  disabled?: boolean;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  glassmorphism?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export const Button = React.memo(({
  children,
  onPress,
  onLongPress,
  variant = 'solid',
  size = 'md',
  radius = 'md',
  disabled = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  glassmorphism = true,
  accessibilityLabel,
  accessibilityHint,
  testID,
}: ButtonProps) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);
  
  const primaryColor = useThemeColor('primary', { variant: 'light' });
  const backgroundColor = useThemeColor('background', { variant: 'primary' });
  const textColor = useThemeColor('text', { variant: 'primary' });
  const disabledColor = useThemeColor('background', { variant: 'disabled' });
  const disabledTextColor = useThemeColor('text', { variant: 'disabled' });
  const disabledBorderColor = useThemeColor('border', { variant: 'disabled' });

  const primaryColorString = useMemo(() => toColorString(primaryColor), [primaryColor]);
  const backgroundColorString = useMemo(() => toColorString(backgroundColor), [backgroundColor]);
  const textColorString = useMemo(() => toColorString(textColor), [textColor]);
  const disabledColorString = useMemo(() => toColorString(disabledColor), [disabledColor]);
  const disabledTextColorString = useMemo(() => toColorString(disabledTextColor), [disabledTextColor]);
  const disabledBorderColorString = useMemo(() => toColorString(disabledBorderColor), [disabledBorderColor]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  useEffect(() => {
    return () => {
      cancelAnimation(scale);
      cancelAnimation(opacity);
    };
  }, []);

  const handlePressIn = useCallback(() => {
    if (disabled || isLoading) return;
    
    scale.value = withSpring(0.98, {
      mass: 0.1,
      damping: 10,
      stiffness: 100,
    });
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }, [disabled, isLoading]);

  const handlePressOut = useCallback(() => {
    if (disabled || isLoading) return;
    
    scale.value = withSpring(1, {
      mass: 0.1,
      damping: 10,
      stiffness: 100,
    });
  }, [disabled, isLoading]);

  const getBackgroundColor = useCallback(() => {
    if (disabled) return disabledColorString;
    if (variant === 'ghost' || variant === 'outline' || variant === 'glass') return 'transparent';
    return primaryColorString;
  }, [disabled, variant, primaryColorString, disabledColorString]);

  const getTextColor = useCallback(() => {
    if (disabled) return disabledTextColorString;
    if (variant === 'ghost' || variant === 'outline') return primaryColorString;
    return textColorString;
  }, [disabled, variant, primaryColorString, textColorString, disabledTextColorString]);

  const getBorderColor = useCallback(() => {
    if (disabled) return disabledBorderColorString;
    if (variant === 'outline') return primaryColorString;
    return 'transparent';
  }, [disabled, variant, primaryColorString, disabledBorderColorString]);

  const renderBackground = useCallback(() => {
    if (variant === 'glass' && glassmorphism) {
      return (
        <BlurView
          intensity={12}
          tint="dark"
          style={StyleSheet.absoluteFill}
        />
      );
    }

    if (variant === 'gradient') {
      return (
        <LinearGradient
          colors={[primaryColorString, `${primaryColorString}80`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      );
    }

    return null;
  }, [variant, glassmorphism, primaryColorString]);

  const renderContent = useCallback(() => (
    <View style={[
      styles.content,
      styles[`content_${size}`],
      fullWidth && styles.fullWidth,
    ]}>
      {isLoading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          <Text
            style={[
              styles.text,
              styles[`text_${size}`],
              { color: getTextColor() },
              disabled && styles.disabledText,
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
          >
            {children}
          </Text>
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </>
      )}
    </View>
  ), [size, fullWidth, isLoading, leftIcon, rightIcon, children, disabled, getTextColor]);

  const buttonStyle = useMemo(() => [
    styles.button,
    styles[`radius_${radius}`],
    {
      backgroundColor: getBackgroundColor(),
      borderColor: getBorderColor(),
    },
    variant === 'outline' && styles.outline,
    disabled && styles.disabled,
    fullWidth && styles.fullWidth,
  ], [variant, radius, disabled, fullWidth, getBackgroundColor, getBorderColor]);

  const accessibilityState: AccessibilityState = useMemo(() => ({
    disabled: disabled || isLoading,
    busy: isLoading,
  }), [disabled, isLoading]);

  return (
    <Animated.View style={[styles.wrapper, fullWidth && styles.fullWidth, animatedStyle]}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || isLoading}
        accessibilityLabel={accessibilityLabel || (typeof children === 'string' ? children : undefined)}
        accessibilityHint={accessibilityHint}
        accessibilityState={accessibilityState}
        testID={testID}
        style={buttonStyle}
      >
        {renderBackground()}
        {renderContent()}
      </Pressable>
    </Animated.View>
  );
});

Button.displayName = 'Button';

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'flex-start',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
  fullWidth: {
    width: '100%',
  },
  outline: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    opacity: 0.7,
  },
  content_xs: { padding: 6 },
  content_sm: { padding: 8 },
  content_md: { padding: 12 },
  content_lg: { padding: 16 },
  content_xl: { padding: 20 },
  text_xs: { fontSize: 12 },
  text_sm: { fontSize: 14 },
  text_md: { fontSize: 16 },
  text_lg: { fontSize: 18 },
  text_xl: { fontSize: 20 },
  radius_none: { borderRadius: 0 },
  radius_sm: { borderRadius: 4 },
  radius_md: { borderRadius: 8 },
  radius_lg: { borderRadius: 12 },
  radius_full: { borderRadius: 9999 },
});
