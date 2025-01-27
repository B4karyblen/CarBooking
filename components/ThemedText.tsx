import React, { forwardRef, useMemo } from 'react';
import { Text, type TextProps, StyleSheet } from 'react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export const ThemedText = forwardRef<Text, ThemedTextProps>(({
  style,
  type = 'default',
  ...rest
}, ref) => {
  const color = useThemeColor('text', { variant: 'primary' });

  return (
    <Text
      ref={ref}
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
});

ThemedText.displayName = 'ThemedText';

const styles = StyleSheet.create({
  default: {
    fontSize: 16,
    fontWeight: '400',
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
  },
  defaultSemiBold: {
    fontSize: 16,
    fontWeight: '600',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
  },
  link: {
    fontSize: 16,
    fontWeight: '400',
    textDecorationLine: 'underline',
  },
});
