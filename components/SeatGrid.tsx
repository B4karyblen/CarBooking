import React, { memo, useCallback } from 'react';
import { 
  StyleSheet, 
  View, 
  useWindowDimensions, 
  Pressable,
  Platform 
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import Animated, { 
  FadeInDown,
  withSpring,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  runOnJS
} from 'react-native-reanimated';
import { COLORS } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/IconSymbol';
import { ThemedText } from '@/components/ThemedText';
import * as haptics from '@/utils/haptics';

export interface Seat {
  id: string;
  status: 'disponible' | 'reservé' | 'aisle' | 'label';
  row?: string;
}

interface SeatGridProps {
  seats: Seat[];
  selectedSeats: string[];
  onSeatSelect: (seatId: string) => void;
  maxSeats: number;
}

const SEAT_ASPECT_RATIO = 1.2;
const SEATS_PER_ROW = 6; // Including aisle and label
const MIN_SEAT_SIZE = 44;
const SPACING = 8;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function SeatItem({ 
  seat, 
  size, 
  isSelected, 
  onSelect 
}: { 
  seat: Seat; 
  size: number; 
  isSelected: boolean; 
  onSelect: () => void; 
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const handlePress = useCallback(() => {
    haptics.selection();
    scale.value = withSequence(
      withSpring(0.9, { damping: 4 }),
      withSpring(1.1, { damping: 4 }),
      withSpring(1, { damping: 4 })
    );
    onSelect();
  }, [onSelect, scale]);

  const handlePressIn = useCallback(() => {
    'worklet';
    scale.value = withSpring(0.95, { damping: 5 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    'worklet';
    scale.value = withSpring(1, { damping: 5 });
  }, [scale]);

  if (seat.status === 'label') {
    return (
      <View style={[styles.seatContainer, { width: size, height: size }]}>
        <ThemedText style={styles.rowLabel}>{seat.row}</ThemedText>
      </View>
    );
  }

  if (seat.status === 'aisle') {
    return <View style={[styles.aisle, { width: size / 2, height: size }]} />;
  }

  const isDisabled = seat.status === 'reservé';
  const backgroundColor = isSelected 
    ? COLORS.primary 
    : isDisabled 
      ? COLORS.gray[300] 
      : COLORS.white;

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={[
        styles.seatContainer,
        {
          width: size,
          height: size,
          backgroundColor,
          borderColor: isSelected ? COLORS.primary : COLORS.primary,
        },
        animatedStyle
      ]}
    >
      <IconSymbol
        name="chair.fill"
        size={size * 0.5}
        color={isSelected ? COLORS.white : isDisabled ? COLORS.gray[400] : COLORS.primary}
      />
      <ThemedText 
        style={[
          styles.seatLabel,
          isSelected && styles.seatLabelSelected,
          isDisabled && styles.seatLabelDisabled
        ]}
      >
        {seat.id}
      </ThemedText>
    </AnimatedPressable>
  );
}

const MemoizedSeatItem = memo(SeatItem);

export function SeatGrid({ 
  seats, 
  selectedSeats, 
  onSeatSelect, 
  maxSeats 
}: SeatGridProps) {
  const { width: windowWidth } = useWindowDimensions();
  const contentWidth = windowWidth - (SPACING * 2);
  const seatSize = Math.max(MIN_SEAT_SIZE, contentWidth / SEATS_PER_ROW);

  const handleSeatPress = useCallback(async (seatId: string) => {
    const seat = seats.find(s => s.id === seatId);
    if (!seat || seat.status === 'reservé') {
      await haptics.notification('error');
      return;
    }

    if (selectedSeats.includes(seatId)) {
      await haptics.impact();
    } else if (selectedSeats.length >= maxSeats) {
      await haptics.notification('warning');
      return;
    } else {
      await haptics.selection();
    }

    onSeatSelect(seatId);
  }, [seats, selectedSeats, maxSeats, onSeatSelect]);

  const renderItem = useCallback(({ item: seat }: { item: Seat }) => (
    <MemoizedSeatItem
      seat={seat}
      size={seatSize}
      isSelected={selectedSeats.includes(seat.id)}
      onSelect={() => handleSeatPress(seat.id)}
    />
  ), [seatSize, selectedSeats, handleSeatPress]);

  return (
    <Animated.View 
      entering={FadeInDown} 
      style={styles.container}
    >
      <FlashList
        data={seats}
        renderItem={renderItem}
        estimatedItemSize={seatSize}
        numColumns={SEATS_PER_ROW}
        contentContainerStyle={styles.gridContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: SPACING }} />}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING,
  },
  gridContent: {
    paddingVertical: SPACING,
  },
  seatContainer: {
    aspectRatio: SEAT_ASPECT_RATIO,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: SPACING / 2,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  aisle: {
    marginHorizontal: SPACING / 2,
  },
  rowLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  seatLabel: {
    fontSize: 12,
    marginTop: 4,
    color: COLORS.primary,
    fontWeight: '500',
  },
  seatLabelSelected: {
    color: COLORS.white,
  },
  seatLabelDisabled: {
    color: COLORS.gray[400],
  },
});
