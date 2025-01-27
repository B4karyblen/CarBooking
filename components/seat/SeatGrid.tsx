import React from 'react';
import { StyleSheet, View, ScrollView, ViewStyle, Dimensions } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  Layout,
  SlideInRight,
  SlideOutLeft,
  withSpring,
  withSequence,
  withTiming,
  withDelay,
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { Colors } from '@/constants/Colors';
import { FR } from '@/constants/translations';
import { ThemedButton } from '../ui/ThemedButton';
import { ThemedText } from '../ui/ThemedText';
import { IconSymbol } from '../ui/IconSymbol';
import type { TripSeat } from '@/types/trip';

interface SeatGridProps {
  seats: TripSeat[];
  selectedSeats: TripSeat[];
  onSeatPress: (seat: TripSeat) => void;
  onContinue: () => void;
}

const GRID_SIZE = 4;
const ANIMATION_DELAY = 50; // Base delay for staggered animations
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SEAT_SIZE = (SCREEN_WIDTH - 60) / GRID_SIZE; // Dynamic seat size based on screen width

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

function SeatItem({ 
  seat, 
  isSelected, 
  onPress, 
  index,
}: { 
  seat: TripSeat; 
  isSelected: boolean; 
  onPress: () => void;
  index: number;
}) {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);
  const bounce = useSharedValue(0);
  const isPremium = seat.isPremium;
  const isOccupied = seat.isOccupied;

  // Enhanced animation styles
  const animatedStyle = useAnimatedStyle(() => {
    const bounceInterpolation = interpolate(
      bounce.value,
      [0, 0.5, 1],
      [1, 1.2, 1],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { scale: scale.value * bounceInterpolation },
        { rotateZ: `${rotation.value}deg` },
        { perspective: 1000 }, // Add 3D perspective
      ],
    };
  });

  const handlePress = async () => {
    if (isOccupied) {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      // Shake animation for occupied seats
      rotation.value = withSequence(
        withTiming(-5, { duration: 50 }),
        withTiming(5, { duration: 100 }),
        withTiming(0, { duration: 50 })
      );
      return;
    }

    await Haptics.selectionAsync();

    // Complex animation sequence
    scale.value = withSequence(
      withTiming(0.9, { duration: 100 }),
      withSpring(1.1, {
        damping: 8,
        stiffness: 100,
      }),
      withSpring(1, {
        damping: 12,
      })
    );

    // Premium seat special animation
    if (isPremium) {
      bounce.value = withSequence(
        withTiming(1, { duration: 300 }),
        withTiming(0, { duration: 300 })
      );
      rotation.value = withSequence(
        withSpring(-5, { damping: 3 }),
        withSpring(5, { damping: 3 }),
        withSpring(0, { damping: 5 })
      );
    }

    onPress();
  };

  const getSeatStyle = (): ViewStyle => {
    const baseStyle = styles.seat;
    const combinedStyle: ViewStyle = { 
      ...baseStyle,
      shadowColor: isPremium ? Colors.warning : Colors.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5,
    };

    if (isSelected) {
      combinedStyle.backgroundColor = Colors.primary;
      combinedStyle.borderColor = Colors.primary;
      combinedStyle.transform = [{ scale: 1.05 }];
    }
    if (isOccupied) {
      combinedStyle.backgroundColor = Colors.gray;
      combinedStyle.borderColor = Colors.textSecondary;
      combinedStyle.opacity = 0.5;
      combinedStyle.shadowOpacity = 0;
    }
    if (isPremium) {
      combinedStyle.borderColor = Colors.warning;
      combinedStyle.borderWidth = 2;
    }

    return combinedStyle;
  };

  return (
    <Animated.View
      entering={FadeIn
        .delay(index * ANIMATION_DELAY)
        .springify()
        .damping(12)}
      exiting={FadeOut}
      layout={Layout.springify()}
      style={[styles.seatContainer, animatedStyle]}
    >
      <ThemedButton
        variant="ghost"
        onPress={handlePress}
        disabled={isOccupied}
        style={getSeatStyle()}
      >
        {isPremium && (
          <AnimatedLinearGradient
            colors={[Colors.warning + '40', Colors.warning + '10']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[StyleSheet.absoluteFill, { borderRadius: 8 }]}
          />
        )}
        
        <IconSymbol
          name="chair.fill"
          size={24}
          color={
            isOccupied
              ? Colors.textSecondary
              : isSelected
              ? Colors.white
              : isPremium
              ? Colors.warning
              : Colors.primary
          }
          style={{ 
            transform: [{ scale: isSelected ? 1.1 : 1 }],
            opacity: isOccupied ? 0.5 : 1,
          }}
        />
        
        <ThemedText
          style={[
            styles.seatNumber,
            isSelected && styles.selectedSeatText,
            isOccupied && styles.occupiedSeatText,
          ]}
        >
          {seat.number}
        </ThemedText>
      </ThemedButton>
    </Animated.View>
  );
}

export function SeatGrid({
  seats,
  selectedSeats,
  onSeatPress,
  onContinue,
}: SeatGridProps) {
  const rows = Array.from({ length: Math.ceil(seats.length / GRID_SIZE) }, (_, i) =>
    seats.slice(i * GRID_SIZE, (i + 1) * GRID_SIZE)
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View 
          entering={SlideInRight.springify()}
          style={styles.legend}
        >
          <View style={styles.legendItem}>
            <View style={[styles.legendSeat, { borderColor: Colors.primary }]} />
            <ThemedText style={styles.legendText}>{FR.available}</ThemedText>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSeat, { borderColor: Colors.warning }]} />
            <ThemedText style={styles.legendText}>{FR.premium}</ThemedText>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSeat, { opacity: 0.5, borderColor: Colors.textSecondary }]} />
            <ThemedText style={styles.legendText}>{FR.occupied}</ThemedText>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSeat, { backgroundColor: Colors.primary, borderColor: Colors.primary }]} />
            <ThemedText style={styles.legendText}>{FR.selected}</ThemedText>
          </View>
        </Animated.View>

        <View style={styles.gridContainer}>
          <BlurView intensity={10} tint="light" style={styles.grid}>
            {rows.map((row, rowIndex) => (
              <Animated.View 
                key={rowIndex}
                entering={SlideInRight.delay(rowIndex * 100).springify()}
                style={styles.row}
              >
                {row.map((seat, seatIndex) => (
                  <SeatItem
                    key={seat.id}
                    seat={seat}
                    isSelected={selectedSeats.some((s) => s.id === seat.id)}
                    onPress={() => onSeatPress(seat)}
                    index={rowIndex * GRID_SIZE + seatIndex}
                  />
                ))}
              </Animated.View>
            ))}
          </BlurView>
        </View>
      </ScrollView>

      {selectedSeats.length > 0 && (
        <Animated.View
          entering={FadeIn.springify()}
          exiting={FadeOut}
          style={styles.bottomSheet}
        >
          <BlurView intensity={20} tint="dark" style={styles.bottomSheetContent}>
            <ThemedText style={styles.selectedCount}>
              {FR.selectedSeatsCount.replace('{count}', selectedSeats.length.toString())}
            </ThemedText>
            <ThemedButton 
              onPress={async () => {
                await Haptics.notificationAsync(
                  Haptics.NotificationFeedbackType.Success
                );
                onContinue();
              }}
              style={styles.continueButton}
            >
              {FR.continue}
            </ThemedButton>
          </BlurView>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  gridContainer: {
    marginTop: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  grid: {
    padding: 16,
    borderRadius: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 12,
  },
  seatContainer: {
    margin: 4,
  },
  seat: {
    width: SEAT_SIZE,
    height: SEAT_SIZE,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  seatNumber: {
    fontSize: 12,
    marginTop: 2,
  },
  selectedSeatText: {
    color: Colors.white,
  },
  occupiedSeatText: {
    color: Colors.textSecondary,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
    padding: 12,
    backgroundColor: `${Colors.gray}14`,
    borderRadius: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  legendSeat: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 1,
    marginRight: 4,
  },
  legendText: {
    fontSize: 12,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  bottomSheetContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    backgroundColor: Colors.gray[900] + '80',
  },
  selectedCount: {
    color: Colors.white,
    fontWeight: '600',
  },
  continueButton: {
    minWidth: 120,
  },
});
