import React, { useCallback } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Dimensions,
  Platform,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolate,
  Extrapolate,
  runOnJS,
  useSharedValue,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import * as haptics from '@/utils/haptics';
import ThemedView from '@/components/ThemedView';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAX_TRANSLATE_Y = -SCREEN_HEIGHT + 50;

interface SeatInfoBottomSheetProps {
  selectedSeats: string[];
  totalPrice: number;
  onContinue: () => void;
}

export const SeatInfoBottomSheet: React.FC<SeatInfoBottomSheetProps> = ({
  selectedSeats,
  totalPrice,
  onContinue,
}) => {
  const translationY = useSharedValue(0);

  const translateY = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: withSpring(selectedSeats.length > 0 ? -200 : 0, {
          damping: 15,
          stiffness: 150,
        }),
      },
    ],
  }));

  const handleContinue = useCallback(async () => {
    await haptics.impact();
    onContinue();
  }, [onContinue]);

  const context = useSharedValue({ y: 0 });
  const gesture = Gesture.Pan()
    .onStart(() => {
      context.value = { y: translationY.value };
    })
    .onUpdate((event) => {
      translationY.value = event.translationY + context.value.y;
      translationY.value = Math.max(translationY.value, MAX_TRANSLATE_Y);
    })
    .onEnd(() => {
      if (translationY.value > -SCREEN_HEIGHT / 3) {
        translationY.value = withSpring(0, { damping: 50 });
      } else {
        translationY.value = withSpring(MAX_TRANSLATE_Y, { damping: 50 });
      }
    });

  const rBottomSheetStyle = useAnimatedStyle(() => {
    const borderRadius = interpolate(
      translationY.value,
      [MAX_TRANSLATE_Y + 50, MAX_TRANSLATE_Y],
      [25, 5],
      Extrapolate.CLAMP
    );

    return {
      borderRadius,
      transform: [
        {
          translateY: translationY.value,
        },
      ],
    };
  });

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={[styles.bottomSheetContainer, rBottomSheetStyle]}>
        <BlurView intensity={80} style={styles.contentContainer}>
          <View style={styles.line} />
          
          <View style={styles.content}>
            <Text style={styles.title}>
              {selectedSeats.length > 0
                ? `${selectedSeats.length} siège${selectedSeats.length > 1 ? 's' : ''} sélectionné${selectedSeats.length > 1 ? 's' : ''}`
                : 'Sélectionnez vos sièges'}
            </Text>

            {selectedSeats.length > 0 && (
              <>
                <View style={styles.seatsContainer}>
                  {selectedSeats.map((seat) => (
                    <View key={seat} style={styles.seatChip}>
                      <Text style={styles.seatChipText}>{seat}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.priceContainer}>
                  <Text style={styles.priceLabel}>Prix total</Text>
                  <Text style={styles.price}>{totalPrice.toLocaleString()} CFA</Text>
                </View>

                <Animated.View
                  entering={selectedSeats.length > 0 ? FadeIn.springify() : undefined}
                  style={styles.buttonContainer}
                >
                  <BlurView intensity={100} style={styles.continueButton}>
                    <Text style={styles.continueButtonText}>Continuer</Text>
                    <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
                  </BlurView>
                </Animated.View>
              </>
            )}
          </View>
        </BlurView>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  bottomSheetContainer: {
    height: SCREEN_HEIGHT,
    width: '100%',
    backgroundColor: Platform.select({
      ios: 'rgba(255, 255, 255, 0.8)',
      android: 'rgba(255, 255, 255, 0.9)',
    }),
    position: 'absolute',
    top: SCREEN_HEIGHT,
    borderRadius: 25,
    overflow: 'hidden',
  },
  contentContainer: {
    flex: 1,
  },
  line: {
    width: 75,
    height: 4,
    backgroundColor: COLORS.gray[300],
    alignSelf: 'center',
    marginVertical: 15,
    borderRadius: 2,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 20,
  },
  seatsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  seatChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 20,
  },
  seatChipText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  priceContainer: {
    marginBottom: 30,
  },
  priceLabel: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 30,
    width: '100%',
    gap: 8,
  },
  continueButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
