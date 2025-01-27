import React, { useMemo } from 'react';
import { 
  Text as RNText, 
  TextProps as RNTextProps, 
  StyleSheet, 
  Platform,
  processColor,
  ColorValue,
} from 'react-native';
import Animated from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import MaskedView from '@react-native-masked-view/masked-view';
import { theme } from '@/theme';
import { useThemeColor } from '@/hooks/useThemeColor';
import type { ThemeTypography } from '@/theme/types';

const AnimatedText = Animated.createAnimatedComponent(RNText);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);
const AnimatedMaskedView = Animated.createAnimatedComponent(MaskedView);

export type TextVariant = keyof ThemeTypography;

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: string;
  animated?: boolean;
  gradient?: boolean;
  gradientColors?: [string, string];
  weight?: '400' | '500' | '600' | '700';
  numberOfLines?: number;
  ellipsizeMode?: 'head' | 'middle' | 'tail' | 'clip';
  selectable?: boolean;
  adjustsFontSizeToFit?: boolean;
}

const toColorString = (color: ColorValue): string => {
  const processed = processColor(color);
  return typeof processed === 'number'
    ? `#${(processed & 0x00FFFFFF).toString(16).padStart(6, '0')}`
    : String(color);
};

export const Text = React.memo(({ 
  style, 
  variant = 'body',
  color,
  animated = false,
  gradient = false,
  gradientColors,
  weight,
  children,
  numberOfLines,
  ellipsizeMode = 'tail',
  selectable = false,
  adjustsFontSizeToFit = false,
  ...props 
}: TextProps) => {
  const TextComponent = animated ? AnimatedText : RNText;
  const defaultColor = useThemeColor('text', { variant: 'primary' });
  const textColor = color || toColorString(defaultColor);
  const primaryColor = useThemeColor('primary', { variant: 'main' });
  const primaryColorString = useMemo(() => toColorString(primaryColor), [primaryColor]);

  const baseStyle = useMemo(() => [
    styles.text,
    theme.typography[variant],
    { color: textColor },
    weight && { fontWeight: weight },
    style,
  ], [variant, textColor, weight, style]);

  if (gradient) {
    const colors = gradientColors || [primaryColorString, `${primaryColorString}80`] as [string, string];
    
    return (
      <AnimatedMaskedView
        maskElement={
          <TextComponent
            style={[baseStyle, { opacity: 1 }]}
            numberOfLines={numberOfLines}
            ellipsizeMode={ellipsizeMode}
            selectable={selectable}
            adjustsFontSizeToFit={adjustsFontSizeToFit}
            {...props}
          >
            {children}
          </TextComponent>
        }
      >
        <AnimatedLinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </AnimatedMaskedView>
    );
  }

  return (
    <TextComponent
      style={baseStyle}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      selectable={selectable}
      adjustsFontSizeToFit={adjustsFontSizeToFit}
      {...props}
    >
      {children}
    </TextComponent>
  );
});

Text.displayName = 'Text';

const styles = StyleSheet.create({
  text: {
    ...Platform.select({
      ios: {
        fontFamily: 'System',
      },
      android: {
        fontFamily: 'Roboto',
      },
    }),
  },
});
