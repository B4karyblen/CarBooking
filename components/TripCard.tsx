import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { IconSymbol } from './ui/IconSymbol';
import { Trip } from '../services/tripService';
import { TRANSPORT_COMPANIES } from '../constants/locations';
import { FR } from '../constants/translations';

const { width } = Dimensions.get('window');
const isSmallDevice = width < 375;

type TripCardProps = {
  trip: Trip;
  onPress?: () => void;
  disabled?: boolean;
};

export function TripCard({ trip, onPress, disabled = false }: TripCardProps) {
  const router = useRouter();
  const company = TRANSPORT_COMPANIES.find(c => c.id === trip.companyId);

  const handlePress = () => {
    if (disabled) return;
    
    if (onPress) {
      onPress();
    } else {
      router.push({
        pathname: '/seat-selection',
        params: { tripId: trip.id },
      });
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.container, disabled && styles.disabled]} 
      onPress={handlePress}
      disabled={disabled}
    >
      <View style={styles.header}>
        <View style={styles.companyInfo}>
          {company?.logo && (
            <Image 
              source={{ uri: company.logo }} 
              style={styles.companyLogo}
              resizeMode="contain"
            />
          )}
          <Text style={styles.companyName} numberOfLines={1} ellipsizeMode="tail">
            {company?.shortName || company?.name || 'Unknown Company'}
          </Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>{FR.tripPrice}</Text>
          <Text style={styles.price}>{trip.price.toLocaleString()} CFA</Text>
        </View>
      </View>

      <View style={styles.timeContainer}>
        <View style={styles.timeSlot}>
          <Text style={styles.time}>{trip.departureTime}</Text>
          <Text style={styles.location} numberOfLines={1} ellipsizeMode="tail">
            {trip.from}
          </Text>
        </View>
        
        <View style={styles.durationContainer}>
          <View style={styles.durationLine} />
          <IconSymbol name="arrow.right" size={16} color={Colors.gray} />
          <View style={styles.durationLine} />
        </View>

        <View style={styles.timeSlot}>
          <Text style={styles.time}>{trip.arrivalTime}</Text>
          <Text style={styles.location} numberOfLines={1} ellipsizeMode="tail">
            {trip.to}
          </Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.seatsInfo}>
          <IconSymbol name="person.2.fill" size={16} color={Colors.gray} />
          <Text style={styles.seatsText}>
            {trip.availableSeats} {FR.seatsAvailable}
          </Text>
        </View>
        <View style={styles.busInfo}>
          <IconSymbol name="bus.fill" size={16} color={Colors.gray} />
          <Text style={styles.busType}>{trip.busType}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: isSmallDevice ? 12 : 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  disabled: {
    opacity: 0.7,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  companyLogo: {
    width: 24,
    height: 24,
    marginRight: 8,
    borderRadius: 4,
  },
  companyName: {
    fontSize: isSmallDevice ? 14 : 16,
    fontWeight: '500',
    color: Colors.text,
    flex: 1,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  priceLabel: {
    fontSize: isSmallDevice ? 12 : 14,
    color: Colors.gray,
  },
  price: {
    fontSize: isSmallDevice ? 16 : 18,
    fontWeight: '600',
    color: Colors.primary,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    paddingVertical: 8,
  },
  timeSlot: {
    flex: 1,
    alignItems: 'center',
  },
  time: {
    fontSize: isSmallDevice ? 14 : 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  location: {
    fontSize: isSmallDevice ? 12 : 14,
    color: Colors.gray,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  durationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 8,
  },
  durationLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  seatsInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seatsText: {
    fontSize: isSmallDevice ? 12 : 14,
    color: Colors.gray,
  },
  busInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  busType: {
    fontSize: isSmallDevice ? 12 : 14,
    color: Colors.gray,
    textTransform: 'capitalize',
  },
});
