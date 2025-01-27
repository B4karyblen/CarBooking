import React from 'react';
import { StyleSheet, View, Text, Pressable, Image, Platform } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeInUp, FadeOutDown } from 'react-native-reanimated';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { TYPOGRAPHY } from '@/utils/theme';

interface BusCardProps {
  busName: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  duration: string;
  amenities: string[];
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const BusCard = ({
  busName,
  departureTime,
  arrivalTime,
  price,
  duration,
  amenities,
  onPress,
}: BusCardProps) => {
  return (
    <AnimatedPressable
      style={styles.container}
      onPress={onPress}
      entering={FadeInUp}
      exiting={FadeOutDown}
    >
      <BlurView intensity={80} style={styles.blurContainer}>
        <View style={styles.header}>
          <View style={styles.busInfo}>
            <Text style={styles.busName}>{busName}</Text>
            <View style={styles.timeContainer}>
              <Text style={styles.time}>{departureTime}</Text>
              <Ionicons name="arrow-forward" size={20} color={COLORS.primary} />
              <Text style={styles.time}>{arrivalTime}</Text>
            </View>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>CFA{price}</Text>
          </View>
        </View>
        
        <View style={styles.details}>
          <Text style={styles.duration}>{duration}</Text>
          <View style={styles.amenities}>
            {amenities.map((amenity, index) => (
              <View key={index} style={styles.amenityTag}>
                <Text style={styles.amenityText}>{amenity}</Text>
              </View>
            ))}
          </View>
        </View>
      </BlurView>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: SIZES.padding,
    marginVertical: SIZES.padding / 2,
    borderRadius: SIZES.radius.large,
    overflow: 'hidden',
    ...SHADOWS.medium,
  },
  blurContainer: {
    padding: SIZES.padding,
    backgroundColor: Platform.select({
      ios: undefined,
      android: 'rgba(255, 255, 255, 0.9)',
    }),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  busInfo: {
    flex: 1,
  },
  busName: {
    ...TYPOGRAPHY.h3,
    color: COLORS.text,
    marginBottom: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  time: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
  },
  priceContainer: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: SIZES.radius.medium,
  },
  price: {
    ...TYPOGRAPHY.body1,
    color: COLORS.surface,
    fontWeight: '600',
  },
  details: {
    marginTop: SIZES.padding,
  },
  duration: {
    ...TYPOGRAPHY.body2,
    color: COLORS.textSecondary,
    marginBottom: 8,
  },
  amenities: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  amenityTag: {
    backgroundColor: COLORS.transparent.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: SIZES.radius.small,
  },
  amenityText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.primary,
  },
});
