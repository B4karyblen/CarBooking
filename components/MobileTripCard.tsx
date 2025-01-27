import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withDelay,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { SPACING, SHADOWS, ANIMATION_CONFIGS } from '@/utils/theme';
import ThemedView from './ThemedView';
import { ThemedText } from './ui/ThemedText';
import type { Trip } from '@/types/trip';
import { useBooking } from '@/context/BookingContext';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface MobileTripCardProps {
  trip: Trip;
  index?: number;
  onPress?: (trip: Trip) => void;
}

export const MobileTripCard: React.FC<MobileTripCardProps> = ({ trip, index = 0, onPress }) => {
  const { setSelectedTrip } = useBooking();
  const router = useRouter();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);

  React.useEffect(() => {
    // Entrance animation
    opacity.value = withSequence(
      withDelay(
        index * 100,
        withSpring(1, ANIMATION_CONFIGS.spring)
      )
    );
    translateY.value = withSequence(
      withDelay(
        index * 100,
        withSpring(0, ANIMATION_CONFIGS.spring)
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value }
    ],
    opacity: opacity.value,
  }));

  const handlePress = () => {
    if (onPress) {
      onPress(trip);
    } else {
      scale.value = withSequence(
        withSpring(0.95, ANIMATION_CONFIGS.spring),
        withSpring(1, ANIMATION_CONFIGS.spring)
      );
      setSelectedTrip(trip);
      router.push('/seat-selection');
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  const formatTime = (time: string) => {
    return new Date(time).toLocaleTimeString('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[styles.container, animatedStyle]}
    >
      <ThemedView
        useShadow={true}
        style={[
          styles.card,
          { borderRadius: 16, overflow: 'hidden' }
        ]}
      >
        {/* Header Section */}
        <ThemedView style={styles.header}>
          <ThemedText variant="h3" color={COLORS.primary}>
            {formatTime(trip.time.departure)}
          </ThemedText>
          <ThemedView style={styles.durationContainer}>
            <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
            <ThemedText variant="caption" style={styles.duration}>
              {trip.time.duration}
            </ThemedText>
          </ThemedView>
          <ThemedText variant="h3" color={COLORS.primary}>
            {formatTime(trip.time.arrival)}
          </ThemedText>
        </ThemedView>

        {/* Location Section */}
        <ThemedView style={styles.locationContainer}>
          <ThemedView style={styles.location}>
            <ThemedText variant="body2">{trip.departureLocation.city}</ThemedText>
            <ThemedText variant="caption" color={COLORS.gray[500]}>
              {trip.departureLocation.terminal}
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.location}>
            <ThemedText variant="body2">{trip.arrivalLocation.city}</ThemedText>
            <ThemedText variant="caption" color={COLORS.gray[500]}>
              {trip.arrivalLocation.terminal}
            </ThemedText>
          </ThemedView>
        </ThemedView>

        {/* Footer Section */}
        <ThemedView style={styles.footer}>
          <ThemedView style={styles.features}>
            {trip.features.map((feature, index) => (
              <ThemedText
                key={index}
                variant="caption"
                color={COLORS.gray[500]}
                style={styles.feature}
              >
                • {feature}
              </ThemedText>
            ))}
          </ThemedView>
          <ThemedView style={styles.priceContainer}>
            {trip.price.discount && (
              <ThemedText
                variant="caption"
                color={COLORS.gray[500]}
                style={styles.originalPrice}
              >
                {formatPrice(
                  trip.price.amount + trip.price.discount,
                  trip.price.currency
                )}
              </ThemedText>
            )}
            <ThemedText variant="h3" color={COLORS.primary}>
              {formatPrice(trip.price.amount, trip.price.currency)}
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.sm,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    marginLeft: SPACING.xs,
  },
  locationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
  },
  location: {
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  feature: {
    marginRight: SPACING.sm,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    textDecorationLine: 'line-through',
    marginBottom: SPACING.xs,
  },
});
