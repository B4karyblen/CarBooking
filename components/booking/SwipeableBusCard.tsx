import React from 'react';
import { View, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedGestureHandler,
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated';
import { PanGestureHandler } from 'react-native-gesture-handler';
import { BlurView } from 'expo-blur';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '@/constants/theme';
import { ThemedText } from '../ThemedText';
import { FR } from '@/constants/translations';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;
const SWIPE_THRESHOLD = CARD_WIDTH * 0.3;

interface BusDetails {
  id: string;
  name: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  availableSeats: number;
  rating: number;
  type: string;
}

interface Props {
  bus: BusDetails;
  onSelect: (bus: BusDetails) => void;
  onQuickBook?: (bus: BusDetails) => void;
}

export const SwipeableBusCard: React.FC<Props> = ({ bus, onSelect, onQuickBook }) => {
  const translateX = useSharedValue(0);
  const cardScale = useSharedValue(1);

  const panGesture = useAnimatedGestureHandler({
    onStart: () => {
      cardScale.value = withSpring(1.02);
    },
    onActive: (event) => {
      translateX.value = event.translationX;
    },
    onEnd: (event) => {
      cardScale.value = withSpring(1);
      
      if (Math.abs(event.translationX) > SWIPE_THRESHOLD) {
        translateX.value = withSpring(
          event.translationX > 0 ? CARD_WIDTH : -CARD_WIDTH,
          {},
          () => {
            if (event.translationX > 0) {
              onQuickBook?.(bus);
            }
          }
        );
      } else {
        translateX.value = withSpring(0);
      }
    },
  });

  const cardStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-CARD_WIDTH, 0, CARD_WIDTH],
      [-10, 0, 10],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { rotate: `${rotate}deg` },
        { scale: cardScale.value },
      ],
    };
  });

  const quickBookOpacityStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, CARD_WIDTH * 0.3],
      [0, 1],
      Extrapolation.CLAMP
    ),
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.quickBookIndicator, quickBookOpacityStyle]}>
        <MaterialCommunityIcons name="flash" size={24} color={COLORS.surface} />
        <ThemedText style={styles.quickBookText}>Réservation rapide</ThemedText>
      </Animated.View>

      <PanGestureHandler onGestureEvent={panGesture}>
        <Animated.View style={[styles.cardContainer, cardStyle]}>
          <BlurView intensity={60} tint="light" style={styles.card}>
            <View style={styles.header}>
              <View>
                <ThemedText style={styles.busName}>{bus.name}</ThemedText>
                <View style={styles.busTypeContainer}>
                  <MaterialCommunityIcons 
                    name="bus-side" 
                    size={16} 
                    color={COLORS.primary} 
                  />
                  <ThemedText style={styles.busType}>{bus.type}</ThemedText>
                </View>
              </View>
              <View style={styles.ratingContainer}>
                <MaterialCommunityIcons name="star" size={16} color={COLORS.warning} />
                <ThemedText style={styles.rating}>{bus.rating}</ThemedText>
              </View>
            </View>

            <View style={styles.timeContainer}>
              <View style={styles.timeBlock}>
                <ThemedText style={styles.timeLabel}>Départ</ThemedText>
                <ThemedText style={styles.time}>{bus.departureTime}</ThemedText>
              </View>
              <View style={styles.timelineContainer}>
                <View style={styles.timeline} />
                <MaterialCommunityIcons 
                  name="bus-marker" 
                  size={24} 
                  color={COLORS.primary} 
                />
                <View style={styles.timeline} />
              </View>
              <View style={styles.timeBlock}>
                <ThemedText style={styles.timeLabel}>Arrivée</ThemedText>
                <ThemedText style={styles.time}>{bus.arrivalTime}</ThemedText>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.footer}>
              <View style={styles.seatsContainer}>
                <MaterialCommunityIcons 
                  name="seat-passenger" 
                  size={20} 
                  color={COLORS.primary} 
                />
                <ThemedText style={styles.seats}>
                  {bus.availableSeats} places disponibles
                </ThemedText>
              </View>
              <TouchableOpacity 
                style={styles.selectButton}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  onSelect(bus);
                }}
              >
                <ThemedText style={styles.price}>{bus.price}CFA</ThemedText>
{/*                 <View style={styles.buttonDivider} /> */}
               {/*  <ThemedText style={styles.selectText}>Sélectionner</ThemedText> */}
              </TouchableOpacity>
            </View>
          </BlurView>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    marginVertical: 8,
    alignSelf: 'center',
  },
  cardContainer: {
    width: '100%',
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  card: {
    padding: 20,
    backgroundColor: COLORS.surface,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  busName: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 8,
  },
  busTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  busType: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.transparent.primary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  rating: {
    marginLeft: 4,
    color: COLORS.warning,
    fontWeight: '600',
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.transparent.primary,
    padding: 16,
    borderRadius: 16,
  },
  timeBlock: {
    flex: 1,
    alignItems: 'center',
  },
  timelineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 8,
  },
  timeline: {
    flex: 1,
    height: 2,
    backgroundColor: COLORS.primary,
    opacity: 0.3,
  },
  timeLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: 6,
    fontWeight: '500',
  },
  time: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.primary,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
    opacity: 0.5,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seatsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.transparent.primary,
    padding: 10,
    borderRadius: 12,
    gap: 8,
  },
  seats: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  selectButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonDivider: {
    width: 1,
    height: 16,
    backgroundColor: COLORS.transparent.white,
    marginHorizontal: 12,
  },
  price: {
    color: COLORS.surface,
    fontWeight: '600',
    fontSize: 16,
  },
  selectText: {
    color: COLORS.surface,
    fontWeight: '500',
  },
  quickBookIndicator: {
    position: 'absolute',
    right: 16,
    top: '50%',
    transform: [{ translateY: -24 }],
    backgroundColor: COLORS.success,
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: -1,
    elevation: 3,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  quickBookText: {
    color: COLORS.surface,
    marginLeft: 8,
    fontWeight: '600',
  },
});
