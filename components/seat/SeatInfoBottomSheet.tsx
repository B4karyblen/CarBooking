import React from 'react';
import { StyleSheet, View, ViewStyle, TextStyle, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  withTiming,
  runOnJS,
  FadeIn,
  SlideInDown,
  FadeOut,
  SlideOutDown,
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import * as Haptics from 'expo-haptics';
import { ThemedText } from '../ui/ThemedText';
import { ThemedButton } from '../ui/ThemedButton';
import { TripSeat } from '@/types/trip';
import { COLORS, SIZES, SHADOWS, TYPOGRAPHY, SPACING } from '@/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconSymbol } from '../ui/IconSymbol';
import { FR } from '@/constants/translations';

interface SeatInfoBottomSheetProps {
  selectedSeats: TripSeat[];
  onContinue: () => void;
  basePrice: number;
  onClose: () => void;
}

export const SeatInfoBottomSheet: React.FC<SeatInfoBottomSheetProps> = ({
  selectedSeats,
  onContinue,
  basePrice,
  onClose,
}) => {
  const translateY = useSharedValue(0);
  const insets = useSafeAreaInsets();

  const panGesture = Gesture.Pan()
    .onBegin(() => {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    })
    .onChange((event) => {
      if (event.translationY > 0) {
        translateY.value = event.translationY;
      }
    })
    .onEnd(() => {
      if (translateY.value > 100) {
        translateY.value = withSpring(0);
      } else {
        translateY.value = withSpring(0);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const calculateTotalPrice = () => {
    return selectedSeats.reduce((total, seat) => {
      return total + (seat.isPremium ? basePrice * 1.2 : basePrice);
    }, 0);
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString('fr-FR', {
      style: 'currency',
      currency: 'XOF',
    });
  };

  const handleConfirm = async () => {
    await Haptics.notificationAsync(
      Haptics.NotificationFeedbackType.Success
    );
    onContinue();
  };

  const handleClose = async () => {
    await Haptics.impactAsync(
      Haptics.ImpactFeedbackStyle.Light
    );
    onClose();
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View
        entering={FadeIn}
        exiting={FadeOut}
        style={styles.overlay}
      >
        <AnimatedBlurView
          entering={SlideInDown}
          exiting={SlideOutDown}
          intensity={20}
          tint="dark"
          style={[
            styles.container,
            { paddingBottom: Math.max(insets.bottom, 20) },
            animatedStyle,
          ]}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <ThemedText style={styles.title}>Selected Seats</ThemedText>
              <Pressable onPress={handleClose} style={styles.closeButtonContainer}>
                <IconSymbol
                  name="xmark.circle.fill"
                  size={28}
                  color={COLORS.text}
                  style={styles.closeButton}
                />
              </Pressable>
            </View>

            <View style={styles.seatList}>
              {selectedSeats.map((seat) => (
                <View key={seat.id} style={styles.seatItem}>
                  <View style={styles.infoRow}>
                    <IconSymbol
                      name="chair.fill"
                      size={24}
                      color={seat.isPremium ? COLORS.warning : COLORS.primary}
                    />
                    <ThemedText style={styles.seatNumber}>
                      Seat {seat.id}
                    </ThemedText>
                    {seat.isPremium && (
                      <View style={styles.premiumBadge}>
                        <IconSymbol
                          name="star.fill"
                          size={16}
                          color={COLORS.warning}
                        />
                        <ThemedText style={styles.premiumText}>
                          Premium
                        </ThemedText>
                      </View>
                    )}
                  </View>

                  <View style={styles.infoRow}>
                    <IconSymbol
                      name="creditcard.fill"
                      size={24}
                      color={COLORS.primary}
                    />
                    <ThemedText style={styles.price}>
                      {formatPrice(seat.isPremium ? basePrice * 1.2 : basePrice)}
                    </ThemedText>
                  </View>

                  {seat.features && seat.features.length > 0 && (
                    <View style={styles.featuresContainer}>
                      <ThemedText style={styles.featuresTitle}>
                        Features
                      </ThemedText>
                      {seat.features.map((feature, index) => (
                        <View key={index} style={styles.featureRow}>
                          <IconSymbol
                            name="checkmark.circle.fill"
                            size={20}
                            color={COLORS.success}
                          />
                          <ThemedText style={styles.feature}>
                            {feature}
                          </ThemedText>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>

            <View style={styles.footer}>
              <View style={styles.totalContainer}>
                <ThemedText style={styles.totalLabel}>Total</ThemedText>
                <ThemedText style={styles.totalPrice}>
                  {formatPrice(calculateTotalPrice())}
                </ThemedText>
              </View>

              <View style={styles.actions}>
                <ThemedButton
                  variant="secondary"
                  style={styles.button}
                  onPress={handleClose}
                >
                  {FR.cancel}
                </ThemedButton>
                <ThemedButton
                  style={{
                    flex: 1,
                    backgroundColor: COLORS.primary,
                  }}
                  onPress={handleConfirm}
                >
                  {FR.confirm}
                </ThemedButton>
              </View>
            </View>
          </View>
        </AnimatedBlurView>
      </Animated.View>
    </GestureDetector>
  );
};

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  closeButtonContainer: {
    padding: 8,
  },
  closeButton: {
    opacity: 0.8,
  },
  seatList: {
    gap: 16,
    marginBottom: 24,
  },
  seatItem: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  seatNumber: {
    fontSize: 18,
    fontWeight: '600',
  },
  price: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.warning + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  premiumText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.warning,
  },
  featuresContainer: {
    gap: 8,
    backgroundColor: COLORS.background + '40',
    padding: 12,
    borderRadius: 12,
  },
  featuresTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  feature: {
    fontSize: 14,
  },
  footer: {
    padding: SIZES.padding,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    marginTop: SPACING.sm,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  totalLabel: {
    fontSize: TYPOGRAPHY.value.fontSize,
    fontWeight: TYPOGRAPHY.value.fontWeight,
  },
  totalPrice: {
    fontSize: TYPOGRAPHY.title.fontSize,
    fontWeight: TYPOGRAPHY.title.fontWeight,
    color: COLORS.primary,
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    flex: 1,
  },
});
