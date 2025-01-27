import React, { useState, useCallback, useMemo } from 'react';
import { StyleSheet, View, Platform, Alert } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, { FadeIn } from 'react-native-reanimated';
import { COLORS } from '@/constants/theme';
import { SeatGrid, Seat } from '@/components/SeatGrid';
import { ThemedText } from '@/components/ThemedText';
import { ThemedButton } from '@/components/ui/ThemedButton';
import { FR } from '@/constants/translations';
import * as haptics from '@/utils/haptics';
import ThemedView from '@/components/ThemedView';

const MOCK_SEATS: Seat[] = Array.from({ length: 40 }, (_, i) => {
  const row = Math.floor(i / 4) + 1;
  const col = (i % 4) + 1;
  return {
    id: `${row}${String.fromCharCode(64 + col)}`, // A, B, C, D
    status: Math.random() > 0.7 ? 'reservé' : 'disponible',
  };
});

const formatSeats = (seats: Seat[]): Seat[] => {
  const result: Seat[] = [];
  const rowCount = Math.ceil(seats.length / 4);

  for (let row = 1; row <= rowCount; row++) {
    // Add row label
    result.push({ id: `label-${row}`, status: 'label', row: row.toString() });

    // Add seats for this row
    for (let col = 1; col <= 4; col++) {
      const seatIndex = (row - 1) * 4 + (col - 1);
      if (seatIndex < seats.length) {
        result.push(seats[seatIndex]);
      }

      // Add aisle after second seat
      if (col === 2) {
        result.push({ id: `aisle-${row}`, status: 'aisle' });
      }
    }
  }

  return result;
};

export default function SeatSelectionScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ tripId: string }>();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const formattedSeats = useMemo(() => formatSeats(MOCK_SEATS), []);

  const handleSeatSelect = useCallback((seatId: string) => {
    setSelectedSeats(prev => {
      const isAlreadySelected = prev.includes(seatId);
      
      if (isAlreadySelected) {
        haptics.impact();
        return prev.filter(id => id !== seatId);
      }
      
      if (prev.length >= 4) {
        haptics.notification('warning');
        Alert.alert(FR.maxSeatsReached);
        return prev;
      }
      
      haptics.selection();
      return [...prev, seatId];
    });
  }, []);

  const handleContinue = async () => {
    if (selectedSeats.length === 0) {
      haptics.notification('error');
      Alert.alert(FR.noSeatsSelected);
      return;
    }
    
    await haptics.notification('success');
    router.push({
      pathname: '/payment',
      params: {
        tripId: params.tripId,
        selectedSeats: selectedSeats.join(','),
      },
    });
  };

  return (
    <ThemedView style={styles.container}>
      <Stack.Screen
        options={{
          title: FR.selectSeats,
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor: COLORS.white,
          headerShadowVisible: false,
        }}
      />

      <Animated.View entering={FadeIn} style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.availableSeat]} />
          <ThemedText style={styles.legendText}>Disponible</ThemedText>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.selectedSeat]} />
          <ThemedText style={styles.legendText}>Sélectionné</ThemedText>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.reservedSeat]} />
          <ThemedText style={styles.legendText}>Réservé</ThemedText>
        </View>
      </Animated.View>

      <View style={styles.gridContainer}>
        <SeatGrid
          seats={formattedSeats}
          selectedSeats={selectedSeats}
          onSeatSelect={handleSeatSelect}
          maxSeats={4}
        />
      </View>

      <Animated.View style={styles.bottomContainer}>
        <BlurView intensity={80} style={styles.bottomBlur}>
          <View style={styles.selectedSeatsInfo}>
            <ThemedText style={styles.selectedSeatsText}>
              {FR.formatString(FR.selectedSeatsCount, { count: selectedSeats.length })}
            </ThemedText>
            <View style={styles.selectedSeatsList}>
              {selectedSeats.map(seatId => (
                <View key={seatId} style={styles.selectedSeatBadge}>
                  <ThemedText style={styles.selectedSeatText}>{seatId}</ThemedText>
                </View>
              ))}
            </View>
          </View>

          <ThemedButton
            onPress={handleContinue}
            disabled={selectedSeats.length === 0}
            style={styles.continueButton}
          >
            {FR.continueButton}
          </ThemedButton>
        </BlurView>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    margin: 16,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendSeat: {
    width: 20,
    height: 20,
    borderRadius: 6,
    marginRight: 8,
  },
  availableSeat: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  selectedSeat: {
    backgroundColor: COLORS.primary,
  },
  reservedSeat: {
    backgroundColor: COLORS.gray[300],
  },
  legendText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  gridContainer: {
    flex: 1,
    marginHorizontal: -16,
  },
  bottomContainer: {
    marginTop: 'auto',
  },
  bottomBlur: {
    padding: 16,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  selectedSeatsInfo: {
    marginBottom: 16,
  },
  selectedSeatsText: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  selectedSeatsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectedSeatBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
  },
  selectedSeatText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '600',
  },
  continueButton: {
    marginTop: 16,
  },
});
