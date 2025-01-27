import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  useSharedValue,
  withDelay,
} from 'react-native-reanimated';
import { COLORS } from '@/constants/theme';

const { width } = Dimensions.get('window');

export const TripCardSkeleton = () => {
  const opacity = useSharedValue(0.3);

  React.useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withDelay(500, withTiming(0.5, { duration: 1000 })),
        withTiming(0.3, { duration: 1000 })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.card, animatedStyle]}>
        <View style={styles.row}>
          <View style={styles.circle} />
          <View style={styles.lines}>
            <View style={styles.line} />
            <View style={[styles.line, { width: '60%' }]} />
          </View>
        </View>
        <View style={[styles.row, { marginTop: 15 }]}>
          <View style={[styles.line, { width: '40%' }]} />
          <View style={[styles.line, { width: '30%' }]} />
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    width: width,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.border,
    marginRight: 12,
  },
  lines: {
    flex: 1,
  },
  line: {
    height: 12,
    backgroundColor: COLORS.border,
    borderRadius: 6,
    marginVertical: 4,
  },
});
