import React from 'react';
import { StyleSheet, Pressable, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  withSequence,
  useSharedValue,
  interpolateColor,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import type { TripSeat } from '@/types/trip';
import { ThemedText } from '../ui/ThemedText';
import { IconSymbol } from '../ui/IconSymbol';
import { COLORS } from '@/constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

interface SeatButtonProps {
  seat: TripSeat;
  isSelected: boolean;
  onPress: () => void;
}

export const SeatButton: React.FC<SeatButtonProps> = ({
  seat,
  isSelected,
  onPress,
}) => {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  
  const triggerHaptic = React.useCallback(() => {
    if (seat.isOccupied) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  }, [seat.isOccupied]);

  const tapGesture = Gesture.Tap()
    .onBegin(() => {
      if (!seat.isOccupied) {
        scale.value = withSpring(0.95, {
          damping: 15,
          stiffness: 300,
        });
        rotation.value = withSequence(
          withSpring(-0.1, { damping: 10 }),
          withSpring(0.1, { damping: 10 }),
          withSpring(0, { damping: 10 })
        );
      }
      runOnJS(triggerHaptic)();
    })
    .onFinalize(() => {
      if (!seat.isOccupied) {
        scale.value = withSpring(1, {
          damping: 15,
          stiffness: 300,
        });
        runOnJS(onPress)();
      }
    });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}rad` },
      ],
    };
  });

  const getBackgroundColor = (): string => {
    if (seat.isOccupied) return COLORS.gray[300];
    if (isSelected) return COLORS.primary;
    return seat.isPremium ? 'transparent' : COLORS.white;
  };

  const getBorderColor = (): string => {
    if (seat.isOccupied) return COLORS.gray[400];
    if (isSelected) return COLORS.primary;
    return seat.isPremium ? COLORS.warning : COLORS.gray[200];
  };

  const getTextColor = (): string => {
    if (seat.isOccupied) return COLORS.gray[500];
    if (isSelected) return COLORS.white;
    return COLORS.gray[700];
  };

  return (
    <GestureDetector gesture={tapGesture}>
      <AnimatedPressable style={[styles.container, animatedStyle]}>
        {seat.isPremium && !seat.isOccupied ? (
          <AnimatedLinearGradient
            colors={[COLORS.warning + '40', COLORS.warning + '10']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[
              styles.gradient,
              {
                borderColor: getBorderColor(),
                opacity: seat.isOccupied ? 0.5 : 1,
              },
            ]}
          >
            <ThemedText
              style={[
                styles.seatNumber,
                { color: getTextColor() },
              ]}
            >
              {seat.number}
            </ThemedText>
            {isSelected && (
              <IconSymbol
                name="checkmark.circle.fill"
                size={16}
                color={COLORS.white}
                style={styles.checkmark}
              />
            )}
          </AnimatedLinearGradient>
        ) : (
          <Animated.View
            style={[
              styles.seat,
              {
                backgroundColor: getBackgroundColor(),
                borderColor: getBorderColor(),
                opacity: seat.isOccupied ? 0.5 : 1,
              } as ViewStyle,
            ]}
          >
            <ThemedText
              style={[
                styles.seatNumber,
                { color: getTextColor() },
              ]}
            >
              {seat.number}
            </ThemedText>
            {isSelected && (
              <IconSymbol
                name="checkmark.circle.fill"
                size={16}
                color={COLORS.white}
                style={styles.checkmark}
              />
            )}
          </Animated.View>
        )}
      </AnimatedPressable>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 44,
    height: 44,
    marginHorizontal: 4,
    marginVertical: 4,
  },
  seat: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  seatNumber: {
    fontSize: 12,
    fontWeight: '600',
  },
  checkmark: {
    position: 'absolute',
    bottom: 2,
    right: 2,
  },
});
