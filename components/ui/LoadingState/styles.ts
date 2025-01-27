import { StyleSheet, DimensionValue, ViewStyle } from 'react-native';
import { LOADING_STATE_CONFIG } from './config';

export const createLoadingStateStyles = () => StyleSheet.create({
  container: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  spinner: {
    aspectRatio: 1,
    borderWidth: 2,
    borderRadius: 9999,
    borderTopColor: 'transparent',
    borderRightColor: 'transparent',
  },
  dot: {
    aspectRatio: 1,
    borderRadius: 9999,
  },
});
