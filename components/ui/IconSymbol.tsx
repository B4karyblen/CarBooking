// This file is a fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight } from 'expo-symbols';
import React from 'react';
import { OpaqueColorValue, StyleProp, TextStyle, ViewStyle } from 'react-native';

// Add your SFSymbol to MaterialIcons mappings here.
const MAPPING = {
  // See MaterialIcons here: https://icons.expo.fyi
  // See SF Symbols in the SF Symbols app on Mac.
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'chevron.left': 'chevron-left',
  'chevron.down': 'keyboard-arrow-down',
  'chevron.up': 'keyboard-arrow-up',
  'chair.fill': 'event-seat',
  'magnifyingglass': 'search',
  'ticket.fill': 'confirmation-number',
  'creditcard.fill': 'credit-card',
  'person.fill': 'person',
  'person.2.fill': 'people',
  'calendar': 'calendar-today',
  'map.fill': 'map',
  'bus.fill': 'directions-bus',
  'arrow.clockwise': 'refresh',
  'arrow.forward': 'arrow-forward',
  'arrow.back': 'arrow-back',
  'arrow.right': 'arrow-forward',
  'arrow.left': 'arrow-back',
  'xmark': 'close',
  'plus': 'add',
  'minus': 'remove',
  'checkmark': 'check',
  'exclamationmark.triangle.fill': 'warning',
  'phone.fill': 'phone',
  'wallet.pass.fill': 'account-balance-wallet',
  'banknote.fill': 'payments',
  'location.fill': 'location-on',
  'share.outline': 'share',
  'close': 'close',
} as Partial<
  Record<
    import('expo-symbols').SymbolViewProps['name'],
    React.ComponentProps<typeof MaterialIcons>['name']
  >
>;

export type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SFSymbols on iOS, and MaterialIcons on Android and web. This ensures a consistent look across platforms, and optimal resource usage.
 *
 * Icon `name`s are based on SFSymbols and require manual mapping to MaterialIcons.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
  weight,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  const materialName = MAPPING[name];
  if (!materialName) {
    console.warn(`No Material Icon mapping found for SF Symbol: ${name}`);
    return null;
  }
  return <MaterialIcons name={materialName} size={size} color={color} style={style} />;
}
