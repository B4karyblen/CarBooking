import React, { useMemo } from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  StyleProp,
  ViewStyle,
  Platform,
  processColor,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { theme } from '@/theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import { Text } from './Text';
import type { ColorVariant } from '@/theme/types';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

type ChipVariant = 'solid' | 'outline' | 'glass' | 'gradient';
type ChipSize = 'sm' | 'md' | 'lg';

interface ChipProps {
  label: string;
  onPress?: () => void;
  onClose?: () => void;
  variant?: ChipVariant;
  size?: ChipSize;
  icon?: keyof typeof Feather.glyphMap;
  selected?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  glassmorphism?: boolean;
  numberOfLines?: number;
  accessibilityLabel?: string;
}

export const Chip = React.memo(({
  label,
  onPress,
  onClose,
  variant = 'solid',
  size = 'md',
  icon,
  selected = false,
  disabled = false,
  style,
  glassmorphism = true,
  numberOfLines = 1,
  accessibilityLabel,
}: ChipProps) => {
  const primaryColor = useThemeColor('primary', { variant: 'main' });
  const backgroundColor = useThemeColor('background', { variant: 'primary' });
  const textColor = useThemeColor('text', { variant: 'primary' });

  // Convert ColorValue to string for LinearGradient
  const primaryColorString = useMemo(() => {
    const processed = processColor(primaryColor);
    return typeof processed === 'number' 
      ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
      : String(primaryColor);
  }, [primaryColor]);

  const sizeStyles = useMemo(() => {
    switch (size) {
      case 'sm':
        return { height: 28, paddingHorizontal: 12 };
      case 'lg':
        return { height: 40, paddingHorizontal: 16 };
      default:
        return { height: 32, paddingHorizontal: 14 };
    }
  }, [size]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: withSpring(disabled ? 1 : selected ? 0.95 : 1, {
            mass: 0.1,
            damping: 10,
            stiffness: 100,
          }),
        },
      ],
      opacity: withSpring(disabled ? 0.5 : 1),
    };
  }, [selected, disabled]);

  const baseStyle = useMemo(() => [
    styles.container,
    sizeStyles,
    variant === 'outline' && {
      borderWidth: 1.5,
      borderColor: primaryColor,
    },
    variant === 'solid' && {
      backgroundColor: selected ? primaryColor : backgroundColor,
    },
    style,
    animatedStyle,
  ], [variant, primaryColor, backgroundColor, selected, sizeStyles, style, animatedStyle]);

  const handlePress = () => {
    if (disabled) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  const handleClose = () => {
    if (disabled) return;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onClose?.();
  };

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
          colors={[primaryColorString, `${primaryColorString}80`]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      );
    }

    return null;
  };

  const iconSize = size === 'sm' ? 16 : size === 'lg' ? 20 : 18;
  const fontSize = size === 'sm' ? 12 : size === 'lg' ? 16 : 14;
  const iconColor = variant === 'outline' ? primaryColor : textColor;

  return (
    <AnimatedPressable
      style={baseStyle}
      onPress={handlePress}
      disabled={disabled}
      accessible
      accessibilityLabel={accessibilityLabel || label}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
    >
      {renderBackground()}
      {icon && (
        <View style={styles.iconContainer}>
          <Feather
            name={icon}
            size={iconSize}
            color={iconColor}
          />
        </View>
      )}
      <Text
        style={[
          styles.label,
          {
            color: variant === 'outline' ? primaryColor : textColor,
            fontSize,
          },
        ]}
        numberOfLines={numberOfLines}
        ellipsizeMode="tail"
      >
        {label}
      </Text>
      {onClose && (
        <Pressable
          style={styles.closeButton}
          onPress={handleClose}
          disabled={disabled}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Close"
        >
          <Feather
            name="x"
            size={iconSize - 2}
            color={iconColor}
          />
        </Pressable>
      )}
    </AnimatedPressable>
  );
});

Chip.displayName = 'Chip';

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
  label: {
    fontWeight: '500',
    textAlign: 'center',
  },
  iconContainer: {
    marginRight: theme.spacing.xs,
  },
  closeButton: {
    marginLeft: theme.spacing.xs,
    padding: 2,
  },
});
