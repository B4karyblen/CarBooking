import React from 'react';
import {
  View,
  StyleSheet,
  Dimensions,
  Pressable,
  Text,
  Platform,
  ViewStyle,
  TextStyle,
} from 'react-native';
import Animated, {
  FadeIn,
  ZoomIn,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { useSafeHaptics } from '@/utils/haptics';

const { width } = Dimensions.get('window');
const SEAT_SIZE = width / 6; // Dynamically calculate seat size based on screen width
const SEAT_MARGIN = 4;

interface MobileSeatGridProps {
  seats: Array<{
    id: string;
    status: 'disponible' | 'selectionne' | 'reserve' | 'premium';
    number: string;
  }>;
  selectedSeats: string[];
  onSeatSelect: (seatId: string) => void;
  maxSeats: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const MobileSeatGrid: React.FC<MobileSeatGridProps> = ({
  seats,
  selectedSeats,
  onSeatSelect,
  maxSeats,
}) => {
  const haptics = useSafeHaptics();

  const handleSeatPress = (seatId: string, status: string) => {
    if (status === 'reserve') {
      haptics.notification('error');
      return;
    }
    
    haptics.selection();
    onSeatSelect(seatId);
  };

  const renderSeat = (seat: any, index: number) => {
    const isSelected = selectedSeats.includes(seat.id);
    const isReserved = seat.status === 'reserve';
    const isPremium = seat.status === 'premium';

    const seatStyle = useAnimatedStyle(() => ({
      transform: [
        {
          scale: withSpring(isSelected ? 1.1 : 1, {
            damping: 15,
            stiffness: 200,
          }),
        },
      ],
    }));

    return (
      <AnimatedPressable
        key={seat.id}
        entering={FadeIn.delay(index * 50).springify()}
        style={[styles.seatContainer, seatStyle]}
        onPress={() => handleSeatPress(seat.id, seat.status)}
        disabled={isReserved}
      >
        <BlurView
          intensity={80}
          tint="light"
          style={[
            styles.seat,
            isSelected && { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
            isReserved && { backgroundColor: COLORS.gray[600], borderColor: COLORS.gray[600], opacity: 0.5 },
            isPremium && { borderColor: COLORS.warning, borderWidth: 2 },
          ]}
        >
          <Text style={[
            {
              fontSize: 14,
              fontWeight: '600',
              color: COLORS.text,
            },
            isSelected && { color: COLORS.white },
            isReserved && { color: COLORS.gray[400] }
          ]}>
            {seat.number}
          </Text>
          {isSelected && (
            <Animated.View 
              entering={ZoomIn}
              style={styles.iconContainer}
            >
              <Ionicons
                name="checkmark-circle"
                size={16}
                color={COLORS.white}
              />
            </Animated.View>
          )}
        </BlurView>
      </AnimatedPressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {seats.map((seat, index) => renderSeat(seat, index))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  } as ViewStyle,
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: SEAT_MARGIN * 2,
  } as ViewStyle,
  seatContainer: {
    width: SEAT_SIZE,
    height: SEAT_SIZE,
    margin: SEAT_MARGIN,
  } as ViewStyle,
  seat: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: Platform.select({
      ios: 'rgba(255, 255, 255, 0.8)',
      android: 'rgba(255, 255, 255, 0.9)',
    }),
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  } as ViewStyle,
  selectedSeat: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  } as ViewStyle,
  reservedSeat: {
    backgroundColor: COLORS.gray[500],
    borderColor: COLORS.gray[500],
    opacity: 0.5,
  } as ViewStyle,
  premiumSeat: {
    borderColor: COLORS.warning,
    borderWidth: 2,
  } as ViewStyle,
  seatNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  } as TextStyle,
  selectedSeatText: {
    color: COLORS.white,
  } as TextStyle,
  reservedSeatText: {
    color: COLORS.gray[500],
  } as TextStyle,
  iconContainer: {
    position: 'absolute',
    top: 4,
    right: 4,
  } as ViewStyle,
});
