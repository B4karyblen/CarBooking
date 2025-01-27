/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

import { useMemo } from 'react';
import { ColorValue } from 'react-native';
import { theme } from '@/theme';
import type { ColorVariant, ThemeColors } from '@/theme/types';

type ColorKey = keyof ThemeColors;
type ColorVariants<T extends ColorKey> = ThemeColors[T] extends ColorVariant
  ? keyof Omit<ColorVariant, 'alpha' | 'gradient'>
  : ThemeColors[T] extends Record<string, ColorValue>
  ? keyof ThemeColors[T]
  : never;

type Alpha = keyof ColorVariant['alpha'];

interface UseThemeColorOptions<T extends ColorKey> {
  variant?: ColorVariants<T>;
  alpha?: Alpha;
}

export function useThemeColor<T extends ColorKey>(
  color: T,
  options: UseThemeColorOptions<T> = {}
): ColorValue {
  const { variant = 'main', alpha } = options;

  return useMemo(() => {
    const colorObj = theme.colors[color];
    
    if (typeof colorObj === 'string') {
      return colorObj as ColorValue;
    }

    if ('alpha' in colorObj && alpha !== undefined) {
      return colorObj.alpha[alpha] as ColorValue;
    }

    if (variant in colorObj) {
      return colorObj[variant as keyof typeof colorObj] as ColorValue;
    }

    return ('main' in colorObj ? colorObj.main : colorObj.primary) as ColorValue;
  }, [color, variant, alpha]);
}
