import React, { useRef, useState, useMemo } from 'react';
import {
  TextInput,
  TextInputProps,
  StyleSheet,
  View,
  Pressable,
  StyleProp,
  ViewStyle,
  Platform,
  processColor,
  ColorValue,
  TextStyle,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolateColor,
  useSharedValue,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useThemeColor } from '@/hooks/useThemeColor';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  glassmorphism?: boolean;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  glassmorphism = true,
  ...props
}: InputProps) {
  const inputRef = useRef<TextInput>(null);
  const [isFocused, setIsFocused] = useState(false);
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);

  const primaryColor = useThemeColor('primary', { variant: 'main' });
  const textColor = useThemeColor('text', { variant: 'primary' });
  const secondaryTextColor = useThemeColor('text', { variant: 'secondary' });
  const tertiaryTextColor = useThemeColor('text', { variant: 'tertiary' });
  const errorColor = useThemeColor('error');

  const primaryColorString = useMemo(() => toColorString(primaryColor), [primaryColor]);
  const textColorString = useMemo(() => toColorString(textColor), [textColor]);
  const secondaryTextColorString = useMemo(() => toColorString(secondaryTextColor), [secondaryTextColor]);
  const tertiaryTextColorString = useMemo(() => toColorString(tertiaryTextColor), [tertiaryTextColor]);
  const errorColorString = useMemo(() => toColorString(errorColor), [errorColor]);

  const handleFocus = () => {
    setIsFocused(true);
    scale.value = withSpring(1.02, {
      mass: 1,
      stiffness: 100,
      damping: 10,
    });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleBlur = () => {
    setIsFocused(false);
    scale.value = withSpring(1, {
      mass: 1,
      stiffness: 100,
      damping: 10,
    });
  };

  const containerAnimatedStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      pressed.value,
      [0, 1],
      ['rgba(255, 255, 255, 0.03)', 'rgba(255, 255, 255, 0.06)']
    );

    return {
      transform: [{ scale: scale.value }],
      backgroundColor,
    };
  });

  const labelAnimatedStyle = useAnimatedStyle(() => {
    return {
      color: error
        ? errorColorString
        : isFocused
        ? primaryColorString
        : secondaryTextColorString,
    };
  });

  const iconColor = error
    ? errorColorString
    : isFocused
    ? primaryColorString
    : secondaryTextColorString;

  return (
    <View style={containerStyle}>
      {label && (
        <Animated.Text style={[styles.label, labelAnimatedStyle]}>
          {label}
        </Animated.Text>
      )}
      <AnimatedPressable
        style={[styles.container, containerAnimatedStyle]}
        onPress={() => inputRef.current?.focus()}
      >
        {glassmorphism && (
          <AnimatedBlurView
            intensity={8}
            tint="dark"
            style={StyleSheet.absoluteFill}
          />
        )}
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={iconColor}
            style={styles.leftIcon}
          />
        )}
        <TextInput
          ref={inputRef}
          placeholderTextColor={tertiaryTextColorString}
          style={[
            styles.input,
            { color: textColorString },
            leftIcon && styles.inputWithLeftIcon,
            rightIcon && styles.inputWithRightIcon,
          ]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        {rightIcon && (
          <Pressable onPress={onRightIconPress} style={styles.rightIcon}>
            <Ionicons
              name={rightIcon}
              size={20}
              color={iconColor}
            />
          </Pressable>
        )}
      </AnimatedPressable>
      {error && (
        <Animated.Text style={[styles.error, { color: errorColorString }]}>
          {error}
        </Animated.Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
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
  input: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    width: '100%',
  },
  inputWithLeftIcon: {
    paddingLeft: 44,
  },
  inputWithRightIcon: {
    paddingRight: 44,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  error: {
    fontSize: 12,
    marginTop: 4,
  },
  leftIcon: {
    position: 'absolute',
    left: 12,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  rightIcon: {
    position: 'absolute',
    right: 12,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
});
