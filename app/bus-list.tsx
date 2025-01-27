import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { BookingProgress } from '@/components/booking/BookingProgress';
import { SwipeableBusCard } from '@/components/booking/SwipeableBusCard';
import { COLORS } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
import { FR } from '@/constants/translations';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown } from 'react-native-reanimated';

// Mock data - replace with your actual data
const BUSES = [
  {
    id: '1',
    name: 'Diarra Trans',
    departureTime: '09:00',
    arrivalTime: '12:30',
    price: 4500,
    availableSeats: 23,
    rating: 4.8,
    type: 'Premium Express'
  },
  {
    id: '2',
    name: 'Mande Trans',
    departureTime: '09:30',
    arrivalTime: '15:30',
    price: 55,
    availableSeats: 20,
    rating: 4.9,
    type: 'Luxury Coach'
  },
  {
    id: '3',
    name: 'SMT Express',
    departureTime: '10:00',
    arrivalTime: '16:00',
    price: 40,
    availableSeats: 25,
    rating: 4.7,
    type: 'City Express'
  },
];

type Bus = typeof BUSES[0];

type SearchParams = {
  from: string;
  to: string;
  date: string;
};

export default function BusList() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { from, to, date } = params as SearchParams;
  const [completedSteps] = React.useState(['search']);

  const formattedDate = React.useMemo(() => {
    try {
      const date_obj = new Date(date);
      const options: Intl.DateTimeFormatOptions = {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      };
      return date_obj.toLocaleDateString('fr-FR', options);
    } catch {
      return date;
    }
  }, [date]);

  const handleSelectBus = (bus: Bus) => {
    router.push({
      pathname: '/seat-selection',
      params: {
        busId: bus.id,
        busName: bus.name,
        departureTime: bus.departureTime,
        arrivalTime: bus.arrivalTime,
        date: date,
        from,
        to,
        price: bus.price.toString()
      }
    });
  };

  const handleQuickBook = (bus: Bus) => {
    router.push({
      pathname: '/booking-confirmation',
      params: { 
        busId: bus.id,
        from,
        to,
        date,
        price: bus.price.toString()
      }
    });
  };

  return (
    <GestureHandlerRootView style={styles.container}>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />
      
      <View style={styles.header}>
        {/* <View style={styles.headerTop}>
          <ThemedText style={styles.title}>{FR.availableBuses}</ThemedText>
          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <ThemedText style={styles.statValue}>{BUSES.length}</ThemedText>
              <ThemedText style={styles.statLabel}>Bus trouvés</ThemedText>
            </View>
            <View style={[styles.stat, styles.statBorder]}>
              <ThemedText style={styles.statValue}>
                {Math.min(...BUSES.map(bus => bus.price))}€
              </ThemedText>
              <ThemedText style={styles.statLabel}>À partir de</ThemedText>
            </View>
          </View>
        </View> */}

        <BlurView intensity={20} tint="light" style={styles.routeInfo}>
          <View style={styles.routeRow}>
            <MaterialCommunityIcons 
              name="map-marker-distance" 
              size={24} 
              color={COLORS.surface} 
            />
            <View style={styles.routeTextContainer}>
              <ThemedText style={styles.fromTo}>
                {from} → {to}
              </ThemedText>
              <ThemedText style={styles.dateText}>{formattedDate}</ThemedText>
            </View>
          </View>
        </BlurView>
      </View>

      <BookingProgress
        currentStep="select"
        completedSteps={completedSteps}
      />

      <FlatList
        data={BUSES}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View
            entering={FadeInDown.delay(index * 100)}
          >
            <SwipeableBusCard
              bus={item}
              onSelect={handleSelectBus}
              onQuickBook={handleQuickBook}
            />
          </Animated.View>
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <MaterialCommunityIcons 
              name="bus-stop" 
              size={64} 
              color={COLORS.textSecondary} 
            />
            <ThemedText style={styles.emptyText}>
              {FR.noRoutesFound}
            </ThemedText>
          </View>
        )}
      />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    padding: 24,
    backgroundColor: COLORS.primary,
    paddingTop: 48,
  },
  headerTop: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.surface,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statBorder: {
    borderLeftWidth: 1,
    borderLeftColor: 'rgba(255, 255, 255, 0.2)',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '600',
    color: COLORS.surface,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  routeInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  routeTextContainer: {
    flex: 1,
  },
  fromTo: {
    fontSize: 18,
    color: COLORS.surface,
    fontWeight: '600',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  listContent: {
    paddingVertical: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
