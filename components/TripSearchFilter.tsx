import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Text,
  Pressable,
  Platform,
  ScrollView,
} from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeIn,
  SlideInRight,
  SlideOutRight,
  Layout,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { COLORS } from '@/constants/theme';
import { useSafeHaptics } from '@/utils/haptics';

const COMPANIES = [
  'Gana Transport',
  'Africa Tours',
  'Bani Transport',
  'Bittar Transport',
];

const BUS_TYPES = ['VIP', 'Standard', 'Premium'];

interface FilterOptions {
  date: Date;
  companies: string[];
  busTypes: string[];
  priceRange: [number, number];
  departureTime: 'morning' | 'afternoon' | 'evening' | null;
}

interface TripSearchFilterProps {
  visible: boolean;
  onClose: () => void;
  onApplyFilters: (filters: FilterOptions) => void;
  initialFilters?: Partial<FilterOptions>;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const TripSearchFilter: React.FC<TripSearchFilterProps> = ({
  visible,
  onClose,
  onApplyFilters,
  initialFilters = {},
}) => {
  const haptics = useSafeHaptics();
  const [filters, setFilters] = useState<FilterOptions>({
    date: initialFilters.date || new Date(),
    companies: initialFilters.companies || [],
    busTypes: initialFilters.busTypes || [],
    priceRange: initialFilters.priceRange || [0, 50000],
    departureTime: initialFilters.departureTime || null,
  });

  const toggleCompany = (company: string) => {
    haptics.selection();
    setFilters(prev => ({
      ...prev,
      companies: prev.companies.includes(company)
        ? prev.companies.filter(c => c !== company)
        : [...prev.companies, company],
    }));
  };

  const toggleBusType = (type: string) => {
    haptics.selection();
    setFilters(prev => ({
      ...prev,
      busTypes: prev.busTypes.includes(type)
        ? prev.busTypes.filter(t => t !== type)
        : [...prev.busTypes, type],
    }));
  };

  const setDepartureTime = (time: 'morning' | 'afternoon' | 'evening' | null) => {
    haptics.selection();
    setFilters(prev => ({
      ...prev,
      departureTime: prev.departureTime === time ? null : time,
    }));
  };

  const handleApply = () => {
    haptics.notification('success');
    onApplyFilters(filters);
    onClose();
  };

  const handleReset = () => {
    haptics.notification('warning');
    setFilters({
      date: new Date(),
      companies: [],
      busTypes: [],
      priceRange: [0, 50000],
      departureTime: null,
    });
  };

  if (!visible) return null;

  return (
    <Animated.View
      entering={SlideInRight}
      exiting={SlideOutRight}
      style={styles.container}
    >
      <BlurView intensity={80} style={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={COLORS.text} />
          </Pressable>
          <Text style={styles.title}>Filtres</Text>
          <Pressable onPress={handleReset} style={styles.resetButton}>
            <Text style={styles.resetText}>Réinitialiser</Text>
          </Pressable>
        </View>

        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Date</Text>
            <View style={styles.datePickerContainer}>
              <DateTimePicker
                value={filters.date}
                mode="date"
                display="default"
                onChange={(_, date) => {
                  if (date) {
                    setFilters(prev => ({ ...prev, date }));
                  }
                }}
                minimumDate={new Date()}
                locale="fr"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Heure de départ</Text>
            <View style={styles.timeButtons}>
              {[
                { id: 'morning', label: 'Matin', icon: 'sunny-outline' },
                { id: 'afternoon', label: 'Après-midi', icon: 'partly-sunny-outline' },
                { id: 'evening', label: 'Soir', icon: 'moon-outline' },
              ].map(({ id, label, icon }) => (
                <AnimatedPressable
                  key={id}
                  style={[
                    styles.timeButton,
                    filters.departureTime === id && styles.selectedTimeButton,
                  ]}
                  onPress={() => setDepartureTime(id as any)}
                  layout={Layout.springify()}
                >
                  <Ionicons
                    name={icon as any}
                    size={20}
                    color={filters.departureTime === id ? COLORS.primary : COLORS.text}
                  />
                  <Text
                    style={[
                      styles.timeButtonText,
                      filters.departureTime === id && styles.selectedTimeButtonText,
                    ]}
                  >
                    {label}
                  </Text>
                </AnimatedPressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Compagnies</Text>
            <View style={styles.chipContainer}>
              {COMPANIES.map((company) => (
                <AnimatedPressable
                  key={company}
                  style={[
                    styles.chip,
                    filters.companies.includes(company) && styles.selectedChip,
                  ]}
                  onPress={() => toggleCompany(company)}
                  layout={Layout.springify()}
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.companies.includes(company) && styles.selectedChipText,
                    ]}
                  >
                    {company}
                  </Text>
                </AnimatedPressable>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Type de bus</Text>
            <View style={styles.chipContainer}>
              {BUS_TYPES.map((type) => (
                <AnimatedPressable
                  key={type}
                  style={[
                    styles.chip,
                    filters.busTypes.includes(type) && styles.selectedChip,
                  ]}
                  onPress={() => toggleBusType(type)}
                  layout={Layout.springify()}
                >
                  <Text
                    style={[
                      styles.chipText,
                      filters.busTypes.includes(type) && styles.selectedChipText,
                    ]}
                  >
                    {type}
                  </Text>
                </AnimatedPressable>
              ))}
            </View>
          </View>
        </ScrollView>

        <Animated.View
          entering={FadeIn}
          style={styles.footer}
        >
          <Pressable
            style={styles.applyButton}
            onPress={handleApply}
          >
            <Text style={styles.applyButtonText}>
              Appliquer les filtres
            </Text>
          </Pressable>
        </Animated.View>
      </BlurView>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '90%',
    backgroundColor: Platform.select({
      ios: 'rgba(255, 255, 255, 0.8)',
      android: 'rgba(255, 255, 255, 0.9)',
    }),
    shadowColor: '#000',
    shadowOffset: {
      width: -2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  closeButton: {
    padding: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: COLORS.text,
  },
  resetButton: {
    padding: 8,
  },
  resetText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 16,
  },
  datePickerContainer: {
    alignItems: 'flex-start',
  },
  timeButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  timeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  selectedTimeButton: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  timeButtonText: {
    fontSize: 14,
    color: COLORS.text,
  },
  selectedTimeButtonText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  selectedChip: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  chipText: {
    fontSize: 14,
    color: COLORS.text,
  },
  selectedChipText: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  applyButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  applyButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
