import { Platform } from 'react-native';

export const mapIcon = (sfSymbol: string): string => {
  const iconMap: { [key: string]: string } = {
    'chevron.down': 'chevron-down',
    'chevron.up': 'chevron-up',
    'chevron.left': 'chevron-left',
    'chevron.right': 'chevron-right',
    'arrow.clockwise': 'refresh',
    'arrow.forward': 'arrow-forward',
    'arrow.back': 'arrow-back',
    'person.2.fill': 'people',
    'bus.fill': 'directions-bus',
    'calendar': 'calendar',
    'location.fill': 'location-on',
    'share.outline': 'share',
    'close': 'close',
  };

  return Platform.select({
    ios: sfSymbol,
    default: iconMap[sfSymbol] || sfSymbol,
  });
};
