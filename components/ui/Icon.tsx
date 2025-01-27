import React from 'react';
import { StyleSheet, View, ViewStyle, StyleProp, ColorValue } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useThemeColor } from '@/hooks/useThemeColor';

interface IconProps {
  name: keyof typeof Feather.glyphMap;
  size?: number;
  color?: ColorValue;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export const Icon = React.memo(({
  name,
  size = 24,
  color,
  style,
  accessibilityLabel,
}: IconProps) => {
  const defaultColor = useThemeColor('text', { variant: 'primary' });
  const iconColor = color || defaultColor;

  return (
    <View 
      style={[styles.container, style]}
      accessible
      accessibilityLabel={accessibilityLabel || `${name} icon`}
      accessibilityRole="image"
    >
      <Feather name={name} size={size} color={iconColor} />
    </View>
  );
});

Icon.displayName = 'Icon';

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
