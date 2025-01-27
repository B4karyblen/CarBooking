import React from 'react';
import { Text, TextStyle, TextProps } from 'react-native';
import { useColorScheme } from 'react-native';
import { COLORS } from '@/constants/theme';
import { TYPOGRAPHY } from '@/utils/theme';

interface ThemedTextProps extends TextProps {
  variant?: keyof typeof TYPOGRAPHY;
  color?: string;
  centered?: boolean;
  style?: TextStyle | TextStyle[] | any;
}

export const ThemedText: React.FC<ThemedTextProps> = ({
  variant = 'body1',
  color,
  centered,
  style,
  children,
  ...props
}) => {
  const isDark = useColorScheme() === 'dark';
  const defaultColor = isDark ? COLORS.dark.text : COLORS.text;

  return (
    <Text
      style={[
        TYPOGRAPHY[variant],
        {
          color: color || defaultColor,
          textAlign: centered ? 'center' : undefined,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};
