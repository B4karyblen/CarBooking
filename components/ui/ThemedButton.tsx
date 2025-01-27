import React from 'react';
import { StyleSheet, TouchableOpacity, TouchableOpacityProps, ViewStyle, TextStyle, ActivityIndicator, Platform } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { COLORS } from '@/constants/theme';
import { SPACING, TYPOGRAPHY } from '@/utils/theme';
import { ThemedText } from './ThemedText';
import { ANIMATION_CONFIGS } from '@/utils/theme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ThemedButtonProps extends Omit<TouchableOpacityProps, 'disabled'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  children: React.ReactNode;
  onPress?: () => void;
}

const getFontSize = (size: ButtonSize) => {
  switch (size) {
    case 'sm':
      return TYPOGRAPHY.body2.fontSize;
    case 'lg':
      return TYPOGRAPHY.h3.fontSize;
    default:
      return TYPOGRAPHY.body1.fontSize;
  }
};

export const ThemedButton: React.FC<ThemedButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
  textStyle,
  children,
  onPress,
  ...props
}) => {
  const scale = useSharedValue(1);

  const getBackgroundColor = () => {
    if (disabled) return COLORS.textSecondary;
    switch (variant) {
      case 'primary':
        return COLORS.primary;
      case 'secondary':
        return COLORS.secondary;
      case 'outline':
      case 'ghost':
        return 'transparent';
      default:
        return COLORS.primary;
    }
  };

  const getBorderColor = () => {
    if (disabled) return COLORS.textSecondary;
    switch (variant) {
      case 'outline':
        return COLORS.primary;
      default:
        return 'transparent';
    }
  };

  const getTextColor = () => {
    if (disabled) return COLORS.background;
    switch (variant) {
      case 'primary':
      case 'secondary':
        return COLORS.background;
      case 'outline':
      case 'ghost':
        return COLORS.primary;
      default:
        return COLORS.background;
    }
  };

  const getPadding = () => {
    switch (size) {
      case 'sm':
        return SPACING.sm;
      case 'lg':
        return SPACING.lg;
      default:
        return SPACING.md;
    }
  };

  const handlePress = () => {
    if (disabled || loading) return;

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    scale.value = withSpring(0.95, ANIMATION_CONFIGS.spring);
    
    setTimeout(() => {
      scale.value = withSpring(1, ANIMATION_CONFIGS.spring);
      onPress?.();
    }, 100);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedTouchable
      onPress={handlePress}
      disabled={disabled || loading}
      style={[
        styles.container,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          padding: getPadding(),
        },
        animatedStyle,
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <ThemedText
          style={StyleSheet.flatten([
            styles.text,
            {
              color: getTextColor(),
              fontSize: getFontSize(size),
            },
            textStyle,
          ])}
        >
          {children}
        </ThemedText>
      )}
    </AnimatedTouchable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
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
    fontFamily: 'Poppins_600SemiBold',
    textAlign: 'center',
  },
});
