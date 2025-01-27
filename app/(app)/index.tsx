import { useState } from 'react';
import { StyleSheet, View, Pressable, Platform, useWindowDimensions } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import DateTimePicker from '@react-native-community/datetimepicker';
import Animated, { 
  useAnimatedScrollHandler,
  useSharedValue,
  withSpring 
} from 'react-native-reanimated';
import { useTabBarScroll } from '@/components/navigation/FuturisticTabBar';

import { COLORS } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
import ThemedView from '@/components/ThemedView';
import { LocationSelect } from '@/components/ui/LocationSelect';
import { FR } from '@/constants/translations';

export default function HomeScreen() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const { height } = useWindowDimensions();
  const scrollManager = useTabBarScroll();

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollManager.scrollY.value = event.contentOffset.y;
    },
    onBeginDrag: () => {
      scrollManager.isScrolling.value = true;
    },
    onEndDrag: () => {
      scrollManager.isScrolling.value = false;
    },
  });

  const handleSearch = () => {
    if (from && to) {
      router.push({
        pathname: '/bus-list',
        params: {
          from,
          to,
          date: date.toISOString(),
        },
      });
    }
  };

  return (
    <Animated.ScrollView
      style={styles.container}
      onScroll={scrollHandler}
      scrollEventThrottle={16}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <LinearGradient
        colors={COLORS.gradient.home}
        style={[styles.headerGradient, { height: height * 0.4 }]}
      />
      
      <View style={styles.titleContainer}>
        <ThemedText style={styles.title}>{FR.findYourJourney}</ThemedText>
        <ThemedText style={styles.subtitle}>{FR.bookWithEase}</ThemedText>
      </View>

      <View style={styles.searchCard}>
        <LocationSelect
          value={from}
          onValueChange={setFrom}
          placeholder={FR.departureCity}
          label={FR.from}
        />

        <View style={styles.divider} />

        <LocationSelect
          value={to}
          onValueChange={setTo}
          placeholder={FR.arrivalCity}
          label={FR.to}
        />

        <View style={styles.divider} />

        <View style={styles.dateContainer}>
          <ThemedText style={styles.label}>{FR.travelDate}</ThemedText>
          <Pressable
            style={styles.dateButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Ionicons name="calendar" size={24} color={COLORS.primary} />
            <ThemedText style={styles.dateText}>
              {date.toLocaleDateString('fr-FR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
              })}
            </ThemedText>
            <Ionicons name="chevron-down" size={20} color={COLORS.textSecondary} />
          </Pressable>
        </View>

        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDatePicker(false);
              if (selectedDate) {
                setDate(selectedDate);
              }
            }}
            minimumDate={new Date()}
          />
        )}

        <Pressable
          style={[styles.searchButton, (!from || !to) && styles.searchButtonDisabled]}
          onPress={handleSearch}
          disabled={!from || !to}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.secondary]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.searchButtonGradient}
          >
            <ThemedText style={styles.searchButtonText}>
              {FR.searchBuses}
            </ThemedText>
          </LinearGradient>
        </Pressable>
      </View>
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: Platform.OS === 'ios' ? 100 : 80, // Account for tab bar
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  titleContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: COLORS.surface,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: COLORS.surface,
    opacity: 0.8,
  },
  searchCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: 24,
    gap: 20,
    ...Platform.select({
      ios: {
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 4,
  },
  dateContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dateText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
  },
  searchButton: {
    marginTop: 8,
    borderRadius: 16,
    overflow: 'hidden',
  },
  searchButtonDisabled: {
    opacity: 0.5,
  },
  searchButtonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  searchButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.surface,
  },
});
